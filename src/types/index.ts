export interface VDOMNode {
  type: string;
  props: Record<string, any>;
  children: VDOMNode[];
  key?: string | number;
}
