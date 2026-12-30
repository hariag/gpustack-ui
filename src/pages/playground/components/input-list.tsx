import { useIntl } from '@umijs/max';
import React, {
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef
} from 'react';
import '../style/input-list.less';
import { MultimodalImageItem } from '../utils/multimodal-input';
import MultimodalRowInput from './multimodal-row-input';

interface InputListProps {
  ref?: any;
  height?: number;
  showUpload?: boolean;
  disabled?: boolean;
  extra?: (data: any) => React.ReactNode;
  showLabel?: boolean;
  addButtonRef?: React.RefObject<HTMLButtonElement>;
  textList: {
    content: string;
    imgs?: MultimodalImageItem[];
    uid: number | string;
    name: string;
    role: string;
  }[];
  onChange?: (
    textList: {
      content: string;
      imgs?: MultimodalImageItem[];
      uid: number | string;
      name: string;
      role: string;
    }[]
  ) => void;
  onPaste?: (e: any, index: number) => void;
  onDeleteImage?: (
    itemUid: number | string,
    updatedImgs: MultimodalImageItem[]
  ) => void;
  onUploadImage?: (list: MultimodalImageItem[], index: number) => void;
  onSelect?: (data: {
    start: number;
    end: number;
    beforeText: string;
    afterText: string;
    index: number;
  }) => void;
}

const InputList: React.FC<InputListProps> = forwardRef(
  (
    {
      textList,
      showLabel = true,
      addButtonRef,
      showUpload = true,
      disabled = false,
      onUploadImage,
      onDeleteImage,
      onChange,
      extra,
      onPaste,
      onSelect
    },
    ref
  ) => {
    const intl = useIntl();
    const messageId = useRef(0);
    const inputs = useRef<Array<{ focus: () => void } | null>>([]);
    const focusIndex = useRef<number | null>(null);

    // Only move focus for a user action that inserts or removes a control.
    useLayoutEffect(() => {
      const index = focusIndex.current;
      if (index === null) return;
      focusIndex.current = null;
      if (!textList.length) {
        addButtonRef?.current?.focus();
      } else {
        inputs.current[Math.min(index, textList.length - 1)]?.focus();
      }
    }, [textList, addButtonRef]);

    const setMessageId = () => {
      messageId.current = messageId.current + 1;
      return messageId.current;
    };

    const handleAdd = () => {
      setMessageId();
      const dataList = [...textList];
      dataList.push({
        content: '',
        uid: messageId.current,
        name: `Document ${dataList.length + 1}`,
        role: 'user'
      });
      focusIndex.current = dataList.length - 1;
      onChange?.(dataList);
    };

    const handleDelete = (dataItem: { uid: number | string }) => {
      const dataList = [...textList];
      const index = dataList.findIndex((item) => item.uid === dataItem.uid);
      if (index !== -1) {
        dataList.splice(index, 1);
        focusIndex.current = index;
        onChange?.(dataList);
      }
    };

    const handleClear = (index: number) => {
      focusIndex.current = index;
      onChange?.(
        textList.map((item, i) =>
          i === index ? { ...item, content: '', imgs: [] } : item
        )
      );
    };

    const handleTextChange = (
      value: string,
      dataItem: { uid: number | string }
    ) => {
      const dataList = textList.map((item) =>
        item.uid === dataItem.uid ? { ...item, content: value } : item
      );
      onChange?.(dataList);
    };

    useImperativeHandle(ref, () => ({
      handleAdd,
      handleDelete,
      handleTextChange,
      setMessageId
    }));

    return (
      <div className="input-list">
        {textList.map((item, index) => {
          const extraNode = extra?.(item);
          return (
            <div key={item.uid} className="input-item" data-uid={item.uid}>
              <div className="input-wrap">
                <MultimodalRowInput
                  inputRef={(node) => {
                    inputs.current[index] = node;
                  }}
                  position={index + 1}
                  onClear={() => handleClear(index)}
                  showUpload={showUpload}
                  disabled={disabled}
                  hasExtra={Boolean(extraNode)}
                  label={showLabel ? `${index + 1}` : null}
                  data={item}
                  placeholder={intl.formatMessage({
                    id: 'playground.embedding.inputyourtext'
                  })}
                  onChange={(value) => handleTextChange(value, item)}
                  onPaste={(e) => onPaste?.(e, index)}
                  onSelect={(data) => onSelect?.({ ...data, index })}
                  onUploadImage={(list) => onUploadImage?.(list, index)}
                  onDeleteImage={(updatedImgs) =>
                    onDeleteImage?.(item.uid, updatedImgs)
                  }
                  onDelete={() => handleDelete(item)}
                />
              </div>
              {extraNode}
            </div>
          );
        })}
      </div>
    );
  }
);

export default InputList;
