
export type edgesType = {
    id: string,
    source: string,
    target: string,
    animated?: boolean,
    sourceHandle?: string,
    targetHandle?: string,
    condition?: string,
}

export type NodesType = {
    id: string,
    type: string,

    position: {
        x: number,
        y: number,
    },
    data: {
        title: string,
        description: string,
        nodeType: string,
    },
    status?: string,//节点状态
    string?: string&Object,
}