import type { edgesType, NodesType } from "../type/index.ts"
//创建插件系统 
export class PluginSystem{
   nodes = new Map<string,NodesType>()
   edges = [] as edgesType[]
   currentNodeId = [] as string[]
   
    constructor(nodes:NodesType[],edges:edgesType[]){
        nodes.forEach(node=>{
            this.nodes.set(node.id,node)
        })
        edges.forEach(edge=>{
            this.edges.push(edge)
        })
       
    }
    //流程节点开始
    start(){
        //存储的是开始节点的id值
        this.currentNodeId = ['start-1']
    }

    //添加节点
    addNode(node:NodesType){
        this.nodes.set(node.id,node)
    }
    //流程节点下一步
    next(context:any){  // context 是运行环境的上下文，用于存储变量和函数
       let nextNodes: string[] = []
       let nextEdges: edgesType[] = []

    this.currentNodeId.forEach(nodeId => {
      const candidates = this.edges.filter(e => e.source === nodeId)
      candidates.forEach(edge => {
        const pass =
          edge.condition ? new Function('data', `return ${edge.condition}`)(context) : true
        if (pass) {
         
            nextNodes.push(edge.target)
        }
      })
    })

    if (nextNodes.length > 0) {
  
      this.currentNodeId = nextNodes
    } else {
      this.currentNodeId = []
    }
      
    }
    // 更新当前流程的节点和变的状态
    updateNodeStatus(){
        this.getCurrentNodes().forEach((node:any) => {
            node.status = 'active'
        })
        this.edges.forEach((edge:any) => {
            if(this.currentNodeId.find(e=>e === edge.target)){
                edge.animated = true
            }else{
                edge.animated = false
            }
        })
        //更新边的状态 
    }  
    end(){
        this.currentNodeId = []
        this.edges.forEach((edge:any) => {
            edge.animated = false
        })
        this.getCurrentNodes().forEach((node:any) => {
            node.status = 'inactive'
        })
    } 

    getCurrentNodes(){
        return this.currentNodeId.map(id => this.nodes.get(id))
    }
    
}