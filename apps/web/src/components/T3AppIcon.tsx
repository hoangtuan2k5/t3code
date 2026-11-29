import appIconUrl from "../../../../assets/workflow-preview/icon-180.png";

export function T3AppIcon(props: { readonly className?: string }) {
  return <img src={appIconUrl} alt="" className={props.className} />;
}
