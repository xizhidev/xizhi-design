# Flow · 流程图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示任务的执行顺序、分支和节点状态。

**关键 API**　通过 nodes 和 edges 描述流程。marker 标记起止节点，status 提供执行状态。通过 selectedId 和 onSelect 在宿主管理选中项。父容器需要指定高度。burst 使用带弹簧约束的力导向布局，计算收敛后显示节点。Neo4j 查询结果应先在应用侧映射为 nodes 和 edges。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Flow } from '@xizhidev/design';

export function Example() {
  return (
        <div style={{ height: 360 }}>
          <Flow
            nodes={[{ id: 'start', title: '开始', marker: true }, { id: 'review', title: '审核' }]}
            edges={[{ id: 'next', source: 'start', target: 'review' }]}
          />
        </div>
  );
}
```

[Storybook · workflow-graph](http://localhost:6007/?path=/docs/workflow-graph--docs)
