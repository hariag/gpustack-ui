import {
  applyBrandingToDocument,
  brandingAtom,
  DEFAULT_BRANDING,
  persistBrandingCache
} from '@/atoms/branding';
import { useLogo } from '@/hooks/use-logo';
import {
  deleteBrandingAsset,
  queryBranding,
  queryBrandingSetting,
  updateBranding,
  uploadBrandingAsset,
  type BrandingConfig,
  type BrandingSlot
} from '@/services/enterprise/apis';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { CardWrapper } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  message,
  Row,
  Select,
  Space,
  Switch,
  Typography,
  Upload
} from 'antd';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { EditorHeader, useEditorStyles } from '../components/editor-layout';

const ASSET_SLOTS: Array<{ slot: BrandingSlot; labelId: string }> = [
  { slot: 'logo_light', labelId: 'enterprise.branding.slotLogoLight' },
  { slot: 'logo_dark', labelId: 'enterprise.branding.slotLogoDark' },
  { slot: 'mini_logo_light', labelId: 'enterprise.branding.slotMiniLight' },
  { slot: 'mini_logo_dark', labelId: 'enterprise.branding.slotMiniDark' },
  { slot: 'favicon', labelId: 'enterprise.branding.slotFavicon' },
  { slot: 'login_bg', labelId: 'enterprise.branding.slotLoginBg' }
];

const BRANDING_CONFIG_FIELDS: ReadonlyArray<keyof BrandingConfig> = [
  'product_name',
  'product_tagline',
  'company_name',
  'copyright_text',
  'login_layout',
  'login_title',
  'login_subtitle',
  'show_login_footer',
  'color_primary',
  'color_link',
  'color_accent',
  'custom_domain',
  'default_theme_mode',
  'custom_css',
  'docs_url',
  'website_url',
  'support_url',
  'changelog_url',
  'hide_community_links',
  'hide_version_info',
  'hide_update_check'
];

const NULLABLE_STRING_FIELDS = new Set<keyof BrandingConfig>([
  'copyright_text',
  'login_title',
  'login_subtitle',
  'color_primary',
  'color_link',
  'color_accent',
  'custom_domain',
  'custom_css',
  'docs_url',
  'website_url',
  'support_url',
  'changelog_url'
]);

export function buildBrandingChanges(
  values: Partial<BrandingConfig>
): Partial<BrandingConfig> {
  const changes: Record<string, any> = {};
  for (const field of BRANDING_CONFIG_FIELDS) {
    if (!(field in values)) continue;
    const raw = values[field];
    if (NULLABLE_STRING_FIELDS.has(field)) {
      if (typeof raw === 'string') {
        const trimmed = raw.trim();
        changes[field] = trimmed ? trimmed : null;
      } else {
        changes[field] = raw ?? null;
      }
    } else if (raw !== undefined) {
      changes[field] = raw;
    }
  }
  return changes as Partial<BrandingConfig>;
}

const BrandingSettings: React.FC = () => {
  const { styles } = useEditorStyles();
  const intl = useIntl();
  const { miniLogo } = useLogo();
  const [form] = Form.useForm<BrandingConfig>();
  const [branding, setBranding] = useAtom(brandingAtom);
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const [busySlot, setBusySlot] = useState<string | null>(null);
  const watched = Form.useWatch([], form);

  const load = async () => {
    try {
      const [data, setting] = await Promise.all([
        queryBranding(),
        queryBrandingSetting().catch(() => null)
      ]);
      const merged = { ...DEFAULT_BRANDING, ...data };
      if (setting && typeof setting.revision === 'number') {
        setRevision(setting.revision);
      }
      setBranding(merged);
      persistBrandingCache(merged);
      applyBrandingToDocument(merged);
      form.setFieldsValue(merged);
    } catch {
      form.setFieldsValue(branding);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      const changes = buildBrandingChanges(values);
      const updated = await updateBranding(revision, changes);
      if (updated && typeof updated.revision === 'number') {
        setRevision(updated.revision);
      }
      await load();
      message.success(intl.formatMessage({ id: 'common.message.success' }));
    } catch (err: any) {
      if (err?.errorFields) return;
      message.error(
        err?.response?.data?.message ||
          err?.message ||
          intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (slot: BrandingSlot, file: File) => {
    setBusySlot(slot);
    try {
      await uploadBrandingAsset(slot, file);
      await load();
      message.success(intl.formatMessage({ id: 'common.message.success' }));
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setBusySlot(null);
    }
  };

  const handleDeleteAsset = async (slot: BrandingSlot) => {
    setBusySlot(slot);
    try {
      await deleteBrandingAsset(slot);
      await load();
      message.success(intl.formatMessage({ id: 'common.message.success' }));
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setBusySlot(null);
    }
  };

  const previewPrimary =
    watched?.color_primary ||
    branding.color_primary ||
    'var(--ant-color-primary)';
  const previewName = watched?.product_name || branding.product_name;
  const previewTagline = watched?.product_tagline || branding.product_tagline;

  return (
    <div>
      <EditorHeader
        title={intl.formatMessage({ id: 'enterprise.settings.branding' })}
        description={intl.formatMessage({
          id: 'enterprise.branding.description'
        })}
      >
        <Button type="primary" loading={saving} onClick={handleSave}>
          {intl.formatMessage({ id: 'common.button.save' })}
        </Button>
      </EditorHeader>
      <Divider className={styles.priorityDivider} />
      <Row gutter={24}>
        <Col xs={24} lg={16}>
          <Form form={form} layout="vertical" initialValues={branding}>
            <Typography.Title level={5} style={{ marginTop: 0 }}>
              {intl.formatMessage({ id: 'enterprise.branding.identity' })}
            </Typography.Title>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="product_name"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.productName'
                  })}
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="company_name"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.companyName'
                  })}
                >
                  <Input />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="product_tagline"
              label={intl.formatMessage({ id: 'enterprise.branding.tagline' })}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="copyright_text"
              label={intl.formatMessage({
                id: 'enterprise.branding.copyright'
              })}
            >
              <Input />
            </Form.Item>

            <Divider />
            <Typography.Title level={5}>
              {intl.formatMessage({ id: 'enterprise.branding.assets' })}
            </Typography.Title>
            <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
              {ASSET_SLOTS.map(({ slot, labelId }) => {
                const url = branding.assets?.[slot];
                return (
                  <Col xs={24} sm={12} key={slot}>
                    <Card
                      size="small"
                      title={intl.formatMessage({ id: labelId })}
                    >
                      <Space direction="vertical" style={{ width: '100%' }}>
                        {url ? (
                          <img
                            src={url}
                            alt={slot}
                            style={{
                              maxHeight: 40,
                              maxWidth: '100%',
                              objectFit: 'contain'
                            }}
                          />
                        ) : (
                          <Typography.Text type="secondary">
                            {intl.formatMessage({
                              id: 'enterprise.branding.defaultAsset'
                            })}
                          </Typography.Text>
                        )}
                        <Space>
                          <Upload
                            showUploadList={false}
                            beforeUpload={(file) => {
                              handleUpload(slot, file);
                              return false;
                            }}
                          >
                            <Button
                              size="small"
                              icon={<UploadOutlined />}
                              loading={busySlot === slot}
                            >
                              {intl.formatMessage({
                                id: 'enterprise.branding.upload'
                              })}
                            </Button>
                          </Upload>
                          {url && (
                            <Button
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                              loading={busySlot === slot}
                              onClick={() => handleDeleteAsset(slot)}
                            >
                              {intl.formatMessage({
                                id: 'common.button.reset'
                              })}
                            </Button>
                          )}
                        </Space>
                      </Space>
                    </Card>
                  </Col>
                );
              })}
            </Row>

            <Divider />
            <Typography.Title level={5}>
              {intl.formatMessage({ id: 'enterprise.branding.theme' })}
            </Typography.Title>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="color_primary"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.colorPrimary'
                  })}
                >
                  <Input placeholder="#1677ff" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="color_link"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.colorLink'
                  })}
                >
                  <Input placeholder="#1677ff" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="color_accent"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.colorAccent'
                  })}
                >
                  <Input placeholder="#00a6fb" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="default_theme_mode"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.defaultTheme'
                  })}
                >
                  <Select
                    options={[
                      { value: 'auto', label: 'Auto' },
                      { value: 'light', label: 'Light' },
                      { value: 'realDark', label: 'Dark' }
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="login_layout"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.loginLayout'
                  })}
                >
                  <Select
                    options={[
                      { value: 'split', label: 'Split' },
                      { value: 'centered', label: 'Centered' }
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="custom_domain"
              label={intl.formatMessage({
                id: 'enterprise.branding.customDomain'
              })}
            >
              <Input placeholder="ai.company.com" />
            </Form.Item>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="docs_url"
                  label={intl.formatMessage({
                    id: 'enterprise.policyLabel.docs'
                  })}
                >
                  <Input placeholder="https://docs.company.com" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="website_url"
                  label={intl.formatMessage({
                    id: 'enterprise.policyLabel.website'
                  })}
                >
                  <Input placeholder="https://company.com" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="hide_community_links"
                  valuePropName="checked"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.hideCommunity'
                  })}
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="hide_version_info"
                  valuePropName="checked"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.hideVersion'
                  })}
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="hide_update_check"
                  valuePropName="checked"
                  label={intl.formatMessage({
                    id: 'enterprise.branding.hideUpdate'
                  })}
                >
                  <Switch />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="custom_css"
              label={intl.formatMessage({
                id: 'enterprise.branding.customCss'
              })}
            >
              <Input.TextArea
                rows={4}
                placeholder=":root { /* safe overrides */ }"
              />
            </Form.Item>
            <Button type="primary" loading={saving} onClick={handleSave}>
              {intl.formatMessage({ id: 'common.button.save' })}
            </Button>
          </Form>
        </Col>
        <Col xs={24} lg={8}>
          <CardWrapper style={{ padding: 20, position: 'sticky', top: 20 }}>
            <Typography.Text
              strong
              style={{ display: 'block', marginBottom: 12 }}
            >
              {intl.formatMessage({ id: 'enterprise.branding.preview' })}
            </Typography.Text>
            <div
              style={{
                borderRadius: 8,
                padding: 20,
                background:
                  'linear-gradient(130deg, var(--ais-soft), var(--ant-color-bg-container))',
                border: '1px solid var(--ant-color-border)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img
                  src={
                    branding.assets?.mini_logo_light ||
                    branding.assets?.logo_light ||
                    miniLogo
                  }
                  alt=""
                  style={{ height: 32, maxWidth: '40%', objectFit: 'contain' }}
                />
                <Typography.Text
                  strong
                  style={{ fontSize: 17, overflowWrap: 'anywhere' }}
                >
                  {previewName}
                </Typography.Text>
              </div>
              <Typography.Paragraph
                type="secondary"
                style={{ marginTop: 8, marginBottom: 16 }}
              >
                {previewTagline}
              </Typography.Paragraph>
              <div
                style={{
                  display: 'inline-block',
                  padding: '6px 14px',
                  borderRadius: 6,
                  background: previewPrimary,
                  color: '#fff',
                  fontSize: 12
                }}
              >
                {intl.formatMessage({
                  id: 'enterprise.branding.previewAction'
                })}
              </div>
            </div>
          </CardWrapper>
        </Col>
      </Row>
    </div>
  );
};

export default BrandingSettings;
