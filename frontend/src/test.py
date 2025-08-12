class Graph:
    def __init__(self,num_node,edges):
        self.num_node=num_node
        self.data=[[] for _ in range(num_node)]
        for n1,n2 in edges:
            self.data[n1].append(n2)
            self.data[n2].append(n1)

    def __repr__(self):
        return '\n'.join([f'{n}:{neighbours}' for n,neighbours in enumerate(self.data)])
    
    def __str__(self):
        return self.__repr__()
    

num_node=5
edges=[(0,1),(0,4),(1,2),(1,3),(1,4),(2,3),(3,4)]

graph=Graph(num_node,edges)
print(graph)

def bfs(graph,root):
    queue=[]
    distance=[None]*len(graph.data)
    discovered=[False]*len(graph.data)
    parent=[None]*len(graph.data)
    discovered[root]=True
    queue.append(root)
    distance[root]=0
    idx=0
    while idx<len(queue):
        # deque operation
        current=queue[idx]
        idx+=1
        # check all edges of current
        for node in graph.data[current]:
            if not discovered[node]:   
                distance[node]= 1+distance[current] 
                parent[node]=current
                discovered[node]=True
                queue.append(node)
    return queue,distance,parent


data=bfs(graph,3)
print(data)
    


# dfs
print('Dfs stuff...')
def dfs(graph,root):
    stack=[]
    discovered=[False]*len(graph.data)
    stack.append(root)
    result=[]

    while len(stack)>0:
        current=stack.pop()
        if not discovered[current]:
            discovered[current]=True
            result.append(current)
            for node in graph.data[current]:
                if not discovered[node]:
                    stack.append(node)
    return result
dfs_result=dfs(graph,3)
print(dfs_result)