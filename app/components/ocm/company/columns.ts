export const columns = [
  {
    title: "STT",
    key: "index",
    width: 70,
    align: "center",
  },
  {
    title: "Mã công ty",
    dataIndex: "companyCode",
    key: "companyCode",
    width: 120,
  },
  {
    title: "Tên công ty",
    dataIndex: "companyName",
    key: "companyName",
    width: 400,
  },
  {
    title: "Địa chỉ",
    dataIndex: "companyAddress",
    key: "companyAddress",
    width: 250,
  },
  {
    title: "Mã số thuế",
    dataIndex: "companyTaxCode",
    key: "companyTaxCode",
    width: 130,
    align: "right",
  },
  {
    title: "Chủ sở hữu",
    key: "investorStakes",
    width: 250,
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
