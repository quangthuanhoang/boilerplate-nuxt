<template>
  <div>
    <h3 class="text-xl font-bold mb-4 text-[#03235E]">{{ hierarchyName }}</h3>

    <div ref="chartContainer" class="org-chart-container" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from "vue";
import { OrgChart } from "d3-org-chart";
import { Modal } from "ant-design-vue";

interface OrgUnit {
  id: number;
  code: string;
  name: string;
  orgUnitType: string;
  headOfUnit: string;
  province: string | null;
  commune: string | null;
}

const { getOrgUnitsByReference } = useGetReference();
const orgUnitLs = ref<OrgUnit[]>([]);

const loadOrgUnit = async () => {
  const res = await getOrgUnitsByReference();
  orgUnitLs.value = res.value;
};
loadOrgUnit();

const adminOrgUnits = computed(() => {
  return orgUnitLs.value.map(unit => ({
    id: unit.id,
    label: unit.name
  }));
});

const defaultNewNode = computed(() => {
  if (adminOrgUnits.value.length > 0) {
    return adminOrgUnits.value[0];
  }
  return { id: 1, label: "Default Unit" };
});

interface TreeNode {
  id: number;
  label: string;
  children?: TreeNode[];
}

interface FlatNode {
  id: string;
  parentId: string | null;
  name: string;
}

interface ParentChildRelation {
  parentOrgUnitId: number | null;
  childOrgUnitId: number;
}

const hierarchyName = "Tập đoàn A";
const router = useRouter();

const myTreeData = ref<TreeNode[]>([]);

const props = defineProps<{
  id: string;
  isEditMode: boolean;
}>();

const emit = defineEmits<{
  (e: "save", data: ParentChildRelation[]): void;
}>();

if (!props.id) {
  router.push("/ocm/tree");
}

const chartContainer = ref<HTMLDivElement | null>(null);
let chart: OrgChart | null = null;

const flattenTreeData = (
  nodes: TreeNode[],
  parentId: string | null = null
): FlatNode[] => {
  let result: FlatNode[] = [];
  nodes.forEach((node) => {
    result.push({
      id: node.id.toString(),
      parentId: parentId,
      name: node.label,
    });
    if (node.children) {
      result = result.concat(flattenTreeData(node.children, node.id.toString()));
    }
  });
  return result;
};

const findNodeAndPerformAction = (
  nodes: TreeNode[],
  targetId: number,
  action: "add" | "edit" | "delete",
  newNode?: Omit<TreeNode, "id">,
  newLabel?: string
): boolean => {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node.id === targetId) {
      if (action === "add" && newNode) {
        const allIds = flattenTreeData(myTreeData.value).map((n) => parseInt(n.id));
        const newId = Math.max(...(allIds.length > 0 ? allIds : [0])) + 1;

        if (!node.children) node.children = [];
        node.children.push({ ...newNode, id: newId });

        return true;
      } else if (action === "edit" && newLabel !== undefined) {
        node.label = newLabel;
        return true;
      }
    }

    if (
      node.children &&
      findNodeAndPerformAction(node.children, targetId, action, newNode, newLabel)
    ) {
      return true;
    }

    if (action === "delete" && node.children) {
      const initialLength = node.children.length;
      node.children = node.children.filter((child) => child.id !== targetId);
      if (node.children.length < initialLength) {
        return true;
      }
    }
  }
  return false;
};

const updateChart = () => {
  if (!chart) return;

  const flatData = flattenTreeData(myTreeData.value);
  chart.data(flatData).render().expandAll();
};

const addNode = (parentId: number) => {
  const newNodeDefaultValues = {
    label: defaultNewNode.value.label,
  };

  const success = findNodeAndPerformAction(
    myTreeData.value,
    parentId,
    "add",
    newNodeDefaultValues
  );

  if (success) {
    updateChart();
  }
};

const editNode = (nodeId: number, label: string) => {
  const success = findNodeAndPerformAction(
    myTreeData.value,
    nodeId,
    "edit",
    undefined,
    label
  );
  if (success) {
    updateChart();
  }
};

const deleteNode = (nodeId: number) => {
  if (myTreeData.value.length === 1 && myTreeData.value[0].id === nodeId) {
    Modal.confirm({
      title:
        "Bạn có chắc chắn muốn xóa node gốc này? Điều này sẽ làm cây tổ chức bị rỗng.",
      centered: true,
      onOk: () => {
        myTreeData.value = [];
        updateChart();
      },
    });
  }

  let success = findNodeAndPerformAction(myTreeData.value, nodeId, "delete");

  if (!success) {
    const initialLength = myTreeData.value.length;
    myTreeData.value = myTreeData.value.filter((root) => root.id !== nodeId);
    if (myTreeData.value.length < initialLength) {
      success = true;
    }
  }

  if (success) {
    updateChart();
  }
};

const exportTreeData = (): ParentChildRelation[] => {
  const result: ParentChildRelation[] = [];

  const traverse = (nodes: TreeNode[], parentId: number | null = null) => {
    nodes.forEach((node) => {
      result.push({
        parentOrgUnitId: parentId,
        childOrgUnitId: node.id,
      });

      if (node.children && node.children.length > 0) {
        traverse(node.children, node.id);
      }
    });
  };

  traverse(myTreeData.value);
  return result;
};

watch(
  () => props.isEditMode,
  (newValue) => {
    if (newValue) {
      if (myTreeData.value.length === 0) {
        myTreeData.value = [
          {
            id: defaultNewNode.value?.id,
            label: defaultNewNode.value?.label,
            children: [],
          },
        ];
      }
    } else {
      const exportedData = exportTreeData();
      emit("save", exportedData);
    }
    updateChart();
  }
);

const getIconMinusSvg = (size: number, color: string) => {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-minus" width="${size}" height="${size}" viewBox="0 0 24 24" stroke-width="3" stroke="${color}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M5 12h14"></path>
  </svg>`;
};

const getIconPlusSvg = (size: number, color: string) => {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-plus" width="${size}" height="${size}" viewBox="0 0 24 24" stroke-width="3" stroke="${color}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M12 5v14"></path>
    <path d="M5 12h14"></path>
  </svg>`;
};

const getIconTrashSvg = (size: number, color: string) => {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-x">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>`;
};

const generateSelectOptions = (selectedValue: string): string => {
  return adminOrgUnits.value
    .map((dept) => {
      const selectedAttr = dept.label === selectedValue ? "selected" : "";
      return `<option value="${dept.label}" ${selectedAttr}>
       ${dept.label}
      </option>`;
    })
    .join("");
};

const initChart = (): void => {
  if (!chartContainer.value) return;

  if (myTreeData.value.length === 0 && props.isEditMode) {
    myTreeData.value = [
      {
        id: defaultNewNode.value?.id,
        label: defaultNewNode.value?.label,
        children: [],
      },
    ];
  }

  const flatData = flattenTreeData(myTreeData.value);

  chart = new OrgChart()
    .container(chartContainer.value)
    .data(flatData)
    .layout("left")
    .nodeHeight(() => 70)
    .childrenMargin(() => 50)
    .compactMarginBetween(() => 35)
    .compactMarginPair(() => 30)
    .siblingsMargin(() => 50)
    .nodeButtonX(() => -13)
    .nodeButtonY(() => -12)
    .buttonContent(({ node: { children } }: any) => {
      const size = 16;
      const color = "white";
      const iconHtml = children
        ? getIconMinusSvg(size, color)
        : getIconPlusSvg(size, color);

      return `<div style="
       border-radius: 50%;
       width: 24px;
       height: 24px;
       display: flex;
       align-items: center;
       justify-content: center;
       background-color: #03235E;
       box-shadow: 0 0 5px rgba(0,0,0,0.5);
       cursor: pointer;
       ">${iconHtml}</div>`;
    })
    .nodeContent((d: any) => {
      const isInEditMode = props.isEditMode;

      if (isInEditMode) {
        const optionsHtml = generateSelectOptions(d.data.name);
        const deleteButton = `<button 
     onclick="window.deleteOrgNode(${d.data.id})" 
     style="
      color: white; 
      cursor: pointer; 
      border: 2px solid #03235E; 
      background-color: white;
      border-radius: 100%; 
      padding: 4px; 
      font-size: 10px;
      line-height: 1;
     "
    >${getIconTrashSvg(16, "#f44336")}</button>`;

        const addButton = `<button 
     onclick="window.addOrgNode(${d.data.id})" 
     style="
      color: white; 
      cursor: pointer; 
      border: 2px solid #03235E; 
      background-color: white;
      border-radius: 100%; 
      padding: 4px; 
      font-size: 10px;
      line-height: 1;
      margin-right: 4px;
     "
    >${getIconPlusSvg(16, "#4CAF50")}</button>`;

        return `
     <div style="
      position: relative; 
      height: 100%;
     ">
      <div style="
       background-color: white;
       border: 2px solid #03235E;
       border-radius: 8px;
       padding: 10px 16px;
       box-shadow: 0 2px 8px rgba(0,0,0,0.1);
       height: 100%;
       display: flex;
       flex-direction: column;
       justify-content: center;
      ">
      <select 
       id="edit-select-${d.data.id}" 
       onchange="window.updateOrgNode(${d.data.id})"
       style="
        width: 100%;
        padding: 6px;
        border: 1px solid #03235E;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 600;
       "
       >
       ${optionsHtml}
       </select>
      </div>

      <div style="
       position: absolute;
       top: -13px;
       right: 8px;
       display: flex;
       gap: 8px;
       background-color: transparent;
      ">
       ${deleteButton}
       ${addButton}
      </div>
     </div>
     `;
      }

      return `
    <div style="
     background-color: white;
     border: 2px solid #03235E;
     border-radius: 8px;
     padding: 10px;
     box-shadow: 0 2px 8px rgba(0,0,0,0.1);
     height: 100%;
     display: flex;
     flex-direction: column;
     justify-content: center;
    ">
     <div style="
      font-weight: 600;
      font-size: 14px;
      color: #03235E;
      text-align: center;
     ">${d.data.name}</div>
    </div>
   `;
    })
    .render()
    .expandAll();
};

onMounted(() => {
  (window as any).addOrgNode = (parentId: number) => {
    addNode(parentId);
  };

  (window as any).updateOrgNode = (nodeId: number) => {
    const selectBox = document.getElementById(
      `edit-select-${nodeId}`
    ) as HTMLSelectElement;

    if (selectBox) {
      const newName = selectBox.value.trim();

      if (newName) {
        editNode(nodeId, newName);
      }
    }
  };

  (window as any).deleteOrgNode = (nodeId: number) => {
    const isRootNode = myTreeData.value.length === 1 && myTreeData.value[0].id === nodeId;

    let title = "Bạn có chắc chắn muốn xóa đơn vị tổ chức này?";
    let content =
      "Hành động này sẽ xóa đơn vị này và 'tất cả các đơn vị tổ chức con' của nó.";

    if (isRootNode) {
      title = "Xóa Node Gốc";
      content =
        "Bạn có chắc chắn muốn xóa node gốc này? Điều này sẽ làm cây tổ chức bị rỗng.";
    }

    Modal.confirm({
      title: title,
      content: content,
      centered: true,
      okText: "Xác nhận",
      cancelText: "Hủy bỏ",
      onOk() {
        deleteNode(nodeId);
      },
    });
  };

  initChart();
});
</script>

<style scoped>
.org-chart-container {
  width: 100%;
  min-height: 500px;
  overflow: auto;
}

:deep(.link) {
  stroke: #03235e;
  stroke-width: 2px;
}

:deep(.node-button-g) {
  cursor: pointer;
}
</style>
