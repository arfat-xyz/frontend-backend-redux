import { Bot, ChartPie, ChartSpline } from "lucide-react";

export type Role = "SUPER_ADMIN" | "ADMIN" | "USER";
export type NavItem = {
  title: string;
  key: string;
  icon?: React.ElementType;
  children?: NavItem[];
  path: string;
  keys?: string[];
  titles?: string[];
};
type RouteType = {
  path: string;
  redirect?: string;
  element?: string;
};
export const routeSetting: NavItem[] = [
  {
    key: "dashboard",
    title: "Dashboard",
    path: "/user/dashboard",
    icon: ChartPie,
  },
  {
    key: "chart",
    title: "menu.chart",
    path: "/chart",
    icon: ChartSpline,
    children: [
      {
        key: "rechart",
        title: "menu.chart.rechart",
        path: "/chart/rechart",
        icon: Bot,
      },
      {
        key: "echart",
        title: "menu.chart.echart",
        path: "/chart/echart",
        icon: Bot,
      },
      { key: "d3", title: "menu.chart.d3", path: "/chart/d3", icon: Bot },
      { key: "antv", title: "menu.chart.antv", path: "/chart/antv", icon: Bot },
    ],
  },
];
function treeToList(tree: NavItem[]) {
  const menuMap = new Map<
    string,
    { titles: string[]; paths: string[]; keys: string[] }
  >();
  const routes: RouteType[] = [];

  function traverse(
    node: NavItem,
    keys: string[] = [],
    titles: string[] = [],
    paths: string[] = []
  ) {
    node.keys = [...keys, node.key];
    node.titles = [...titles, node.title];

    const fullpath: string = node.path;
    const newPaths = [...paths, fullpath];

    if (node.children && node.children.length > 0) {
      node.children.forEach((child) =>
        traverse(child, node.keys ?? [], node.titles ?? [], newPaths)
      );
      routes.push({
        path: fullpath,
        redirect: node.children[0].path,
      });
    } else {
      menuMap.set(fullpath, {
        titles: [...node.titles],
        keys: [...node.keys],
        paths: newPaths,
      });
      routes.push({
        path: fullpath,
        element: fullpath,
      });
    }
  }

  tree.forEach((node) => traverse(node));
  return { menuMap, routes };
}

export const { menuMap, routes } = treeToList(routeSetting);
