export const columns = [
  {
    title: "STT",
    key: "index",
    width: 50,
    align: "center",
  },
  {
    title: "Mã kênh",
    dataIndex: "code",
    key: "code",
    width: 120,
  },
  {
    title: "Tên kênh",
    dataIndex: "name",
    key: "name",
    width: 280,
  },
  {
    title: "Mô tả",
    dataIndex: "description",
    key: "description",
    width: 300,
  },
  {
    title: "Trạng thái",
    key: "status",
    width: 80,
    align: "center",
  },
  {
    title: "Người cập nhật",
    dataIndex: "updatedBy",
    key: "updatedBy",
    width: 115,
  },
  {
    title: "Ngày cập nhật",
    dataIndex: "updatedAt",
    key: "updatedAt",
    width: 115,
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

export const columnsChannelOrg = [
  {
    title: "STT",
    key: "index",
    width: 50,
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
    title: "Vùng",
    dataIndex: "address",
    key: "address",
    width: 160,
  },
  {
    title: "Tỉnh/ Thành phố",
    dataIndex: "province",
    key: "province",
    width: 190,
  },
  {
    title: "Lãnh đạo tổ chức",
    dataIndex: "headOfUnit",
    key: "headOfUnit",
    width: 160,
    align: "left",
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
