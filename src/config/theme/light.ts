import { COLOR_PRIMARY, FONT_FAMILY, FONT_FAMILY_CODE } from './constants';

export default {
  'root-entry-name': 'variable',
  hashed: false,
  components: {
    Layout: {
      headerHeight: 48
    },
    Modal: { borderRadiusLG: 20 },
    Segmented: {
      borderRadiusLG: 14,
      borderRadius: 12,
      borderRadiusSM: 9,
      borderRadiusXS: 6
    },
    Input: {
      inputFontSize: 14,
      inputFontSizeLG: 14
    },
    InputNumber: {
      handleWidth: 32
    },
    Tag: {
      defaultBg: '#fafafa'
    },
    Steps: {
      descriptionMaxWidth: 200,
      iconSizeSM: 20
    },
    Table: {
      headerBorderRadius: 12,
      cellPaddingInline: 12,
      cellPaddingBlock: 12,
      cellFontSize: 14,
      rowSelectedHoverBg: '#f3f7ff',
      rowHoverBg: '#f3f7ff',
      rowSelectedBg: 'transparent',
      headerSortActiveBg: 'transparent',
      headerSortHoverBg: 'transparent',
      bodySortBg: 'transparent',
      headerSplitColor: '#e4ebf6',
      headerBg: '#f7faff'
    },
    Button: {
      contentFontSizeLG: 14,
      primaryShadow: '0 4px 12px rgb(44 83 214 / 16%)',
      defaultShadow: 'none',
      dangerShadow: 'none'
    },
    Tabs: {
      titleFontSizeLG: 14
    },
    DatePicker: {
      fontSizeLG: 14
    },
    Alert: {
      withDescriptionPadding: '12px 16px',
      withDescriptionIconSize: 18
    },
    Card: {
      headerHeight: 50
    },
    Menu: {
      iconSize: 16,
      iconMarginInlineEnd: 12,
      itemBorderRadius: 4,
      itemSelectedColor: COLOR_PRIMARY,
      itemHeight: 32,
      groupTitleColor: 'rgba(0,0,0,1)',
      itemHoverColor: 'rgba(0,0,0,1)',
      itemColor: 'rgba(0,0,0,1)',
      itemHoverBg: 'rgba(0,0,0,0.04)',
      itemActiveBg: 'rgba(0,0,0,0.04)',
      menuItemSelectedBg: '#e8eaed'
    },
    Progress: {
      lineBorderRadius: 3
    },
    Dropdown: {
      controlItemBgActive: '#ebf1ff',
      controlItemBgActiveHover: '#ebf1ff'
    },
    Select: {
      optionSelectedBg: '#ebf1ff',
      fontSizeLG: 14
    },
    Message: {
      contentPadding: '12px 16px'
    },
    Tooltip: {
      colorBgSpotlight: '#3e3e3e'
    },
    Cascader: {
      dropdownHeight: 240,
      optionSelectedFontWeight: 400
    },
    Slider: {
      handleSize: 8,
      handleSizeHover: 8,
      railSize: 4,
      handleActiveOutlineColor: '#B4B4B4', // disable default outline
      handleActiveColor: '#D0D0D0', // same as the rail color
      handleColor: '#D0D0D0', // same as the rail color
      handleHoverColor: '#B4B4B4', // same as the rail hover color
      trackBg: 'rgba(0,0,0,0.15)',
      trackHoverBg: '#B4B4B4',
      dotActiveBorderColor: 'rgba(0,0,0,0.25)',
      dotBorderColor: 'rgba(0,0,0,0.25)'
    },
    Descriptions: {
      itemPaddingBottom: 8
    }
  },
  token: {
    darkMode: false,
    // `system-ui` leads so each platform gets its own UI grotesque (SF Pro on
    // macOS, Segoe UI Variable on Windows) instead of the old stack, which
    // missed on Windows all the way down to Arial. The CJK faces are the other
    // half of the fix: the product ships zh-CN and ja-JP, and with no CJK entry
    // those locales fell to the browser default — often a serif on Windows,
    // rendering in a different family from the Latin text beside it.
    fontFamily: FONT_FAMILY,
    fontFamilyCode: FONT_FAMILY_CODE,
    colorText: '#122c4b',
    colorTextSecondary: '#405d82',
    colorTextTertiary: '#536d90',
    colorTextQuaternary: '#6f84a1',
    colorTextPlaceholder: '#5b7191',
    colorLink: '#254ed0',
    colorLinkHover: '#183cae',
    colorLinkActive: '#142f91',
    colorSplit: '#e4ebf6',
    colorBorderSecondary: '#e4ebf6',
    colorPrimary: COLOR_PRIMARY,
    colorSuccess: '#0aa382',
    colorBorder: '#dce5f5',
    borderRadiusOuter: 16,
    borderRadiusLG: 12,
    borderRadius: 9,
    borderRadiusSM: 6,
    borderRadiusXS: 4,
    colorBgContainer: '#ffffff',
    colorBgLayout: '#f1f5fc',
    fontSize: 14,
    motion: true
  }
};
