import FullMarkdown from '@/components/full-markdown';
import { DownloadOutlined, ScanOutlined } from '@ant-design/icons';
import { CopyButton } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Segmented, Space, Spin, Tooltip } from 'antd';
import { useMemo, useState } from 'react';
import ThinkContent from '../components/multiple-chat/think-content';
import { normalizeOCRResult } from '../config/ocr';
import type { Preview } from './preview';
import { ocrPreviewSections } from './table';

export type Result = ReturnType<typeof normalizeOCRResult>;

function downloadResult(text: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([text], { type: 'text/plain;charset=utf-8' })
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function OCRResult({
  value,
  pages,
  loading
}: {
  value?: Result;
  pages: Preview[];
  loading: boolean;
}) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id: 'playground.ocr.' + id });
  const [view, setView] = useState('rendered');
  const tab = view === 'layout' && !value?.blocks.length ? 'rendered' : view;
  const markdown = value?.markdown ?? value?.raw ?? '';
  const sections = useMemo(() => ocrPreviewSections(markdown), [markdown]);
  const text =
    tab === 'json' || tab === 'layout'
      ? JSON.stringify(
          tab === 'layout' ? value?.blocks : (value?.json ?? value),
          null,
          2
        )
      : tab === 'raw'
        ? value?.raw
        : markdown;
  return (
    <section className="tf-media-pane tf-ocr-result">
      <div className="tf-media-head">
        <h3>{t('result')}</h3>
        {!!text && (
          <Space size={4}>
            <CopyButton text={text} size="small" type="text" />
            <Tooltip title={t('save')}>
              <Button
                type="text"
                size="small"
                aria-label={t('save')}
                icon={<DownloadOutlined />}
                onClick={() =>
                  downloadResult(
                    text,
                    'TokenFlash.' +
                      (tab === 'json' || tab === 'layout'
                        ? 'json'
                        : tab === 'raw'
                          ? 'txt'
                          : 'md')
                  )
                }
              />
            </Tooltip>
          </Space>
        )}
      </div>
      <Segmented
        value={tab}
        size="middle"
        options={[
          { value: 'rendered', label: t('result.rendered') },
          { value: 'markdown', label: 'Markdown' },
          { value: 'json', label: 'JSON' },
          { value: 'raw', label: t('result.raw') },
          {
            value: 'layout',
            label: t('result.layout'),
            disabled: !value?.blocks.length
          }
        ]}
        onChange={setView}
      />
      <div className="tf-media-body ais-scroll-region" aria-busy={loading}>
        {!value ? (
          <div className="tf-media-empty">
            {loading ? <Spin /> : <ScanOutlined />}
            <span>{t(loading ? 'recognizing' : 'result.empty')}</span>
          </div>
        ) : (
          <>
            {value.reasoning && <ThinkContent content={value.reasoning} />}
            {tab === 'rendered' ? (
              sections.map((section, key) =>
                typeof section === 'string' ? (
                  <FullMarkdown content={section} key={key} />
                ) : (
                  <div className="tf-ocr-table ais-scroll-region" key={key}>
                    <table>
                      <tbody>
                        {section.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, columnIndex) => {
                              const Cell = cell.header ? 'th' : 'td';
                              return (
                                <Cell
                                  key={columnIndex}
                                  rowSpan={cell.rows}
                                  colSpan={cell.cols}
                                >
                                  {cell.text}
                                </Cell>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )
            ) : tab === 'layout' ? (
              pages.map((page, index) => (
                <figure className="tf-ocr-layout" key={page.page}>
                  <img
                    src={page.src}
                    alt={intl.formatMessage(
                      { id: 'playground.ocr.page' },
                      { page: page.page }
                    )}
                  />
                  {value.blocks
                    .filter((b) => (b.page ?? 0) === index)
                    .map(({ text: content, box }, i) => (
                      <Tooltip key={i} title={content} placement="top">
                        <span
                          className="tf-ocr-bounds"
                          style={{
                            left: box[0] / 10 + '%',
                            top: box[1] / 10 + '%',
                            width: (box[2] - box[0]) / 10 + '%',
                            height: (box[3] - box[1]) / 10 + '%'
                          }}
                        />
                      </Tooltip>
                    ))}
                </figure>
              ))
            ) : (
              <pre>{text}</pre>
            )}
          </>
        )}
      </div>
    </section>
  );
}
