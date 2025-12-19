export const columns = [
  {
    title: "STT",
    key: "index",
    width: 70,
    align: "center",
  },
  {
    title: "Tên vùng",
    dataIndex: "name",
    key: "name",
    width: 275,
  },
  {
    title: "Cấp vùng",
    dataIndex: "territoryLevel",
    key: "territoryLevel",
    width: 150,
  },
  {
    title: "Kênh bán",
    dataIndex: "channel",
    key: "channel",
    width: 150,
  },
  {
    title: "Quản lý vùng",
    dataIndex: "territoryManager",
    key: "territoryManager",
    width: 200,
  },
  {
    title: "Trạng thái",
    key: "status",
    width: 100,
    align: "center",
  },
  {
    title: "Người cập nhật",
    dataIndex: "updatedBy",
    key: "updatedBy",
    width: 135,
  },
  {
    title: "Ngày cập nhật",
    dataIndex: "updatedAt",
    key: "updatedAt",
    width: 120,
    align: "center",
  },
  {
    title: "",
    key: "action",
    width: 50,
    align: "center",
    fixed: "right",
  },
];

export const columnsTerritoryOrg = [
  {
    title: "STT",
    key: "index",
    width: 70,
    align: "center",
  },
  {
    title: "Tên tổ chức",
    dataIndex: "name",
    key: "name",
    width: 280,
  },
  {
    title: "Loại tổ chức",
    dataIndex: "orgUnitType",
    key: "orgUnitType",
    width: 120,
  },
  {
    title: "Kênh",
    dataIndex: "channel",
    key: "address",
    width: 160,
  },
  {
    title: "Lãnh đạo tổ chức",
    dataIndex: "headOfUnit",
    key: "headOfUnit",
    width: 160,
    align: "center",
  },
  {
    title: "Tỉnh/ Thành phố",
    dataIndex: "province",
    key: "province",
    width: 160,
  },
  {
    title: "Trạng thái",
    key: "status",
    width: 100,
    align: "center",
  },
  {
    title: "",
    key: "action",
    width: 50,
    align: "center",
    fixed: "right",
  },
];