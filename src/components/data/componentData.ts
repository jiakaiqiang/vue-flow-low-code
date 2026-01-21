//组件的数据结构  id 名称 类型 描述  位置    存储数据   id和其他表示一起关联数据

 interface ComponentData {
  id: string;
  name: string;
  type: string;
  description: string;
  position: {
    x: number;
    y: number;
  };

}
import {ref} from 'vue'


export const componentData: ComponentData[] = [
    {
        id: 'task-custom',
        name: '任务下发',
        type: 'task',
        description: '任务选择',
        position: {
            x: 100,
            y: 100
        },
        
    },
    {
        id: 'path-custom',
        name: '路径选择',
        type: 'path',
        description: '路径选择',
        position: {
            x: 200,
            y: 200
        },
    },
    {
        id: 'light-custom',
        name: '补光灯',
        type: 'light',
        description: '补光灯',
        position: {
            x: 300,
            y: 300
        },
    },
    {
        id: 'arm-custom',
        name: '机械臂',
        type: 'arm',
        description: '机械臂',
        position: {
            x: 300,
            y: 400
        },
    },
    {
        id: 'concation-custom',
        name: '条件',
        type: 'concation',
        description: '条件',
        position: {
            x: 400,
            y: 400
        },
    }
]


export const optionButtonList =[{
    name:"保存",
    size:"small",
    type:"primary",
    event:"save",

},{
    name:"回退",
    size:"small",
    type:"primary",
    event:"back",
}]

export const elements = ref([
    {
        id: 'start-1',
        type: 'custom-input',
        position: { x: 400, y: 50 },
        data: {
          title: '开始节点',
          description: '流程起点',
          nodeType: '开始'
        }
      }
])
export const edges = ref([])