# KnowledgeGraph · 知识图谱

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

用节点和有向边查看实体之间的关系。

**关键 API**　通过 nodes 和 edges 提供数据，layout 支持 burst、ring、skeleton。可通过 selectedId、selectedEdgeId 和对应回调控制选中项。父容器需要指定高度。burst 使用带弹簧约束的力导向布局，计算收敛后显示节点。Neo4j 查询结果应先在应用侧映射为 nodes 和 edges。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { KnowledgeGraph } from '@xizhidev/design';

export function Example() {
  return (
        <div style={{ height: 360 }}>
          <KnowledgeGraph
            nodes={[{ id: 'station', label: '滨江站', core: true }, { id: 'line', label: '地铁 8 号线' }]}
            edges={[{ id: 'route', source: 'station', target: 'line', label: '属于线路' }]}
            layout="ring"
          />
        </div>
  );
}
```

[Storybook · knowledge-graph](http://localhost:6007/?path=/docs/knowledge-graph--docs)
