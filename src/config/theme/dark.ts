import { COLOR_PRIMARY, FONT_FAMILY, FONT_FAMILY_CODE } from './constants';

export default {
  'root-entry-name': 'variable',
  hashed: false,
  components: {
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
      defaultBg: '#1c2f4b'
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
      rowSelectedHoverBg: '#1c2f4b',
      rowHoverBg: '#1c2f4b',
      rowSelectedBg: 'transparent',
      headerSortActiveBg: 'transparent',
      headerSortHoverBg: 'transparent',
      bodySortBg: 'transparent',
      headerSplitColor: 'rgba(255, 255, 255, 0.12)',
      headerBg: '#192941'
    },
    Button: {
      contentFontSizeLG: 14,
      primaryShadow: 'none',
      defaultShadow: 'none',
      dangerShadow: 'none'
    },
    Tabs: {
      titleFontSizeLG: 14,
      itemSelectedColor: '#87bdff',
      itemHoverColor: '#b0d5ff',
      itemActiveColor: '#76b0ff',
      inkBarColor: '#80a8ff'
    },
    DatePicker: {
      fontSizeLG: 14
    },
    Alert: {
      withDescriptionPadding: '12px 16px',
      withDescriptionIconSize: 18
    },
    Menu: {
      iconSize: 16,
      iconMarginInlineEnd: 12,
      itemBorderRadius: 4,
      itemHeight: 32,
      itemSelectedColor: '#87bdff',
      darkItemSelectedBg: '#0c1629',
      darkItemHoverBg: 'rgba(255, 255, 255, 0.03)',
      groupTitleColor: 'rgba(255, 255, 255, 0.88)',
      itemHoverColor: 'rgba(255, 255, 255, 0.88)',
      itemColor: 'rgba(255, 255, 255, 0.65)',
      itemHoverBg: 'rgba(255, 255, 255, 0.06)',
      itemActiveBg: 'rgba(255, 255, 255, 0.08)',
      menuItemSelectedBg: '#292929'
    },
    Progress: {
      lineBorderRadius: 4
    },
    Dropdown: {
      controlItemBgActive: '#333',
      controlItemBgActiveHover: '#333'
    },
    Select: {
      optionSelectedBg: '#333',
      fontSizeLG: 14
    },
    Message: {
      contentPadding: '12px 16px'
    },
    Tooltip: {
      // colorBgSpotlight: '#333'
    },
    Cascader: {
      dropdownHeight: 240,
      optionSelectedFontWeight: 400
    },
    Slider: {
      handleSize: 10,
      handleSizeHover: 11,
      railSize: 4,
      handleActiveOutlineColor: 'rgba(135,168,255,0.24)',
      handleActiveColor: '#b0caff',
      handleColor: '#87a8ff',
      handleHoverColor: '#b0caff',
      railBg: '#2e4666',
      railHoverBg: '#35527a',
      trackBg: '#87a8ff',
      trackHoverBg: '#b0caff',
      dotActiveBorderColor: '#87a8ff',
      dotBorderColor: '#546b8e'
    },
    Descriptions: {
      itemPaddingBottom: 8
    }
  },
  token: {
    darkMode: true,
    fontFamily: FONT_FAMILY,
    fontFamilyCode: FONT_FAMILY_CODE,
    colorText: '#e5edff',
    colorTextSecondary: '#b6c9e8',
    colorTextTertiary: '#9bb2d5',
    colorTextPlaceholder: '#95aed2',
    colorPrimary: COLOR_PRIMARY,
    // Raised lightness for link / text-button readability in dark mode:
    // #4ca3ff clears 5.8:1 on #1e1e1e containers and 5.05:1 on #292929 overlays.
    colorPrimaryText: '#87bdff',
    colorPrimaryTextHover: '#b0d5ff',
    colorLink: '#87bdff',
    colorLinkHover: '#b0d5ff',
    colorLinkActive: '#76b0ff',
    colorSuccess: '#48A77E',
    // Translucent alpha borders preserve crisp, uniform separation across all
    // dark surface depths (#141414 layout, #1e1e1e container, #292929 elevated).
    colorBorder: 'rgba(255, 255, 255, 0.14)',
    colorBorderSecondary: 'rgba(255, 255, 255, 0.08)',
    colorSplit: 'rgba(255, 255, 255, 0.08)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.48), 0 2px 8px rgba(0, 0, 0, 0.36)',
    boxShadowSecondary:
      '0 6px 20px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.32)',
    borderRadiusOuter: 16,
    borderRadiusLG: 12,
    borderRadius: 9,
    borderRadiusSM: 6,
    borderRadiusXS: 4,
    fontSize: 14,
    motion: true,
    // `colorFill: '#0d182c'` was here alongside `colorBgBase` and is gone.
    // It is antd's FIRST-LEVEL FILL — "the darkest fill color… currently only
    // used in the hover effect of Slider", and in this app also the scrollbar
    // thumb's hover. Setting it to the same value as the base background made
    // both invisible in the dark theme. antd's own dark derivation is
    // `rgba(255,255,255,0.18)`, i.e. a LIGHT overlay, which is what a fill on a
    // dark canvas has to be.
    colorBgBase: '#0d182c',
    // Matches `--color-bg-page` in the dark block of `global.less`.
    colorBgLayout: '#0c1629',
    menuItemSelectedBg: '#292929'
  }
};
