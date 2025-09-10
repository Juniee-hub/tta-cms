// utils/tableHeaderUtils.ts
export type ColumnNode = {
    key: string;
    label: string;
    width?: string; // tbody에서도 사용할 수 있게 옵션
    className?: string;
    onClick?: () => void;
    children?: ColumnNode[];
};

export type HeaderCell = {
    key: string;
    label: string;
    colSpan: number;
    rowSpan: number;
};

function getDepth(node: ColumnNode): number {
    if (!node.children || node.children.length === 0) return 1;
    return 1 + Math.max(...node.children.map(getDepth));
}

function countLeaves(node: ColumnNode): number {
    if (!node.children || node.children.length === 0) return 1;
    return node.children.map(countLeaves).reduce((a, b) => a + b, 0);
}

export function TitleTopMuliHeaderRows(nodes: ColumnNode[]): HeaderCell[][] {
    const maxDepth = Math.max(1, ...nodes.map(getDepth));
    const rows: HeaderCell[][] = Array.from({ length: maxDepth }, () => []);

    function walk(node: ColumnNode, depth: number) {
        const hasChildren = !!(node.children && node.children.length > 0);
        const colSpan = hasChildren ? node.children!.map(countLeaves).reduce((a, b) => a + b, 0) : 1;
        const rowSpan = hasChildren ? 1 : maxDepth - depth + 1;

        rows[depth - 1].push({
            key: node.key,
            label: node.label,
            colSpan,
            rowSpan,
        });

        if (hasChildren) {
            node.children!.forEach((c) => walk(c, depth + 1));
        }
    }

    nodes.forEach((n) => walk(n, 1));
    return rows;
}

export function getLeafColumns(nodes: ColumnNode[]): ColumnNode[] {
    const out: ColumnNode[] = [];
    const dfs = (n: ColumnNode) => {
        if (!n.children || n.children.length === 0) out.push(n);
        else n.children.forEach(dfs);
    };
    nodes.forEach(dfs);
    return out;
}

export function flattenColumns(nodes: ColumnNode[]): ColumnNode[] {
    const out: ColumnNode[] = [];
    for (const c of nodes) {
        if (c.children && c.children.length > 0) {
            for (const child of c.children) {
                out.push({
                    ...child,
                    className: child.className ?? c.className,
                    onClick: child.onClick ?? c.onClick,
                    width: child.width ?? c.width,
                });
            }
        } else {
            out.push(c);
        }
    }
    return out;
}
