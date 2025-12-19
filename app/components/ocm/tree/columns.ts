export const columns = [
  {
    title: "STT",
    key: "index",
    width: 70,
    align: "center",
  },
  {
    title: "Mã cây tổ chức",
    dataIndex: "code",
    key: "code",
    width: 125,
  },
  {
    title: "Tên cây tổ chức",
    dataIndex: "name",
    key: "name",
    width: 400,
  },
  {
    title: "Loại cây tổ chức",
    dataIndex: "hierarchyType",
    key: "hierarchyType",
    width: 130,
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
    key: "updatedAt",
    width: 150,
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
