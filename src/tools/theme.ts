// theme.ts
import type { ThemeConfig } from "antd";

export const green = "#4CAF7D"
export const red = "#D64562"
export const gray = "#9E9E9E"

export const colors = {
  primary: {
    purpleOk: "#533D84",
    default: "#722ED1",
    light: "#7A5DB0",
    dark: "#3D2D63",
    accent: "#9C7DE0",
  },
  complementary: {
    teal: "#3DA68D",
    gold: "#E0B84C",
  },
  neutral: {
    light: "#F5F5F7",
    medium: "#C1C1C7",
    dark: "#1C1C1E",
  },
  feedback: {
    success: "#3da68dff",
    warning: "#E0B84C",
    error: "#D64545",
    info: "#9C7DE0",
  },
};

export const defaultPalette: string[] = [
  "#4CAF7D",
  "#D64562",
  "#533D84",
  "#722ED1",
  "#7A5DB0",
  "#3D2D63",
  "#9C7DE0",
  "#3DA68D",
  "#E0B84C",
  "#3da68dff",
  "#D64545",
  "#9C7DE0",

];

export const theme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary.default,
    colorInfo: colors.feedback.info,
    colorSuccess: colors.feedback.success,
    colorWarning: colors.feedback.warning,
    colorError: colors.feedback.error,

    colorTextBase: colors.neutral.dark, // texto fuerte / párrafos
    colorText: colors.neutral.dark,
    colorTextSecondary: colors.neutral.medium, // labels, breadcrumbs
    colorBgBase: colors.neutral.light, // body
    colorBgLayout: colors.neutral.light, // layout background
    colorBgContainer: "#ffffff", // cards, inputs
    colorBorder: "#E6E7EB",
    colorSplit: "#EEF0F2",

    // UI feel
    borderRadius: 10,
    controlHeight: 36,
    fontSize: 14,
    wireframe: false,
  },

  components: {
    Layout: {
      headerBg: "#ffffff",
      headerPadding: "0 20px",
      bodyBg: colors.neutral.light,
      footerBg: colors.neutral.light,
      siderBg: colors.primary.dark, // fondo del Sider
      lightSiderBg: colors.primary.dark,
      triggerBg: colors.primary.dark,
      triggerColor: colors.neutral.light,
    },

    Menu: {
      colorBgContainer: colors.primary.dark, // coincide con Sider
      colorItemText: colors.neutral.light,
      colorItemTextHover: "#ffffff",
      colorItemTextSelected: "#ffffff",
      colorItemBgSelected: colors.primary.accent,
      colorItemBgHover: "#2A2440",
      colorSubItemBg: "transparent",
      itemBorderRadius: 10,
    },

    Button: {
      colorPrimary: colors.primary.default,
      colorPrimaryHover: colors.primary.light,
      colorPrimaryActive: "#4B317A",
      borderRadius: 10,
      controlHeight: 38,
      paddingInline: 14,
      defaultBg: "#ffffff",
      defaultColor: colors.primary.default,
      defaultBorderColor: colors.primary.default,
      defaultHoverBorderColor: colors.primary.light,
      defaultHoverColor: colors.primary.light,
    },

    Breadcrumb: {
      colorText: colors.neutral.medium,
      colorTextHeading: colors.neutral.dark,
      linkColor: colors.primary.default,
    },

    Typography: {
      colorText: colors.neutral.dark,
      colorTextSecondary: colors.neutral.medium,
      titleMarginBottom: 8,
    },

    Input: {
      activeBorderColor: colors.primary.default,
      hoverBorderColor: colors.primary.light,
      colorBgContainer: "#ffffff",
      colorText: colors.neutral.dark,
      colorTextPlaceholder: "#A9AEB5",
      borderRadius: 10,
    },

    Tabs: {
      itemSelectedColor: colors.primary.default,
      inkBarColor: colors.primary.default,
      itemHoverColor: colors.primary.light,
      titleFontSize: 14,
    },

    Card: {
      colorBgContainer: "#ffffff",
      colorBorderSecondary: "#E9EBEF",
      paddingLG: 20,
      borderRadiusLG: 14,
      headerFontSize: 16,
    },

    Table: {
      headerBg: "#FAFAFB",
      headerColor: colors.neutral.dark,
      borderColor: "#EEF0F2",
      rowHoverBg: "#FAFAFE",
    },

    Tag: {
      defaultColor: colors.primary.default,
      defaultBg: "#F5F1FF",
      borderRadiusSM: 999,
    },

    Alert: {
      colorSuccess: colors.feedback.success,
      colorWarning: colors.feedback.warning,
      colorError: colors.feedback.error,
      colorInfo: colors.feedback.info,
    },
  },
};
