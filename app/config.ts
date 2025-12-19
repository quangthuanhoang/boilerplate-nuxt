const OCM_ORG_MENU = [
  { id: "1.1", label: "Tổ chức", to: "/ocm/org" },
  { id: "1.2", label: "Công ty", to: "/ocm/company" },
  { id: "1.3", label: "Mô hình tổ chức", to: "/ocm/model" },
  { id: "1.4", label: "Cây tổ chức", to: "/ocm/tree" },
];
const OCM_CM_MENU = [
  { id: "2.1", label: "Quản lý kênh bán", to: "/ocm/channel" },
];
const OCM_SPM_MENU = [
  { id: "3.1", label: "Quản lý đối tác dịch vụ", to: "/ocm/spm" },
];
const OCM_TERRITORY_MENU = [
  { id: "4.1", label: "Vùng thị trường", to: "/ocm/territory" },
];

const BASE_BREADCRUMB = { breadcrumbName: "Trang chủ", path: "/" };
const OCM_BREADCRUMB = {
  breadcrumbName: "Tổ chức & Kênh bán",
  path: "/ocm/org",
};

export const navigationTree = {
  ocm: {
    org: {
      title: "Quản lý tổ chức",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_ORG_MENU,
    },
    company: {
      title: "Quản lý công ty",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_ORG_MENU,
    },
    model: {
      title: "Mô hình tổ chức",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_ORG_MENU,
    },
    tree: {
      title: "Cây tổ chức",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_ORG_MENU,
      children: {
        config: {
          title: "Cấu hình cây tổ chức",
          baseBreadcrumbs: [
            BASE_BREADCRUMB,
            OCM_BREADCRUMB,
            {
              breadcrumbName: "Cây tổ chức",
              path: "/ocm/tree",
            },
          ],
          menuItems: OCM_ORG_MENU,
        },
      },
    },
    channel: {
      title: "Quản lý kênh bán",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_CM_MENU,
    },
    spm: {
      title: "Quản lý đối tác dịch vụ",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_SPM_MENU,
    },
    territory: {
      title: "Vùng thị trường",
      baseBreadcrumbs: [BASE_BREADCRUMB, OCM_BREADCRUMB],
      menuItems: OCM_TERRITORY_MENU,
    },
  },
  "product-service": {
    title: "Sản phẩm & Dịch vụ",
    baseBreadcrumbs: [BASE_BREADCRUMB],
    menuItems: [],
  },
  "price-sale-policy": {
    title: "Giá & Chính sách bán hàng",
    baseBreadcrumbs: [BASE_BREADCRUMB],
    menuItems: [],
  },
  "sale-kpi": {
    title: "Chỉ tiêu bán hàng",
    baseBreadcrumbs: [BASE_BREADCRUMB],
    menuItems: [],
  },
  "customer-360": {
    title: "Khách hàng 360",
    baseBreadcrumbs: [BASE_BREADCRUMB],
    menuItems: [],
  },
};
