interface Props {
    title?: string;
    subtitle?: string;
}



export const CustomHeader = ({ title, subtitle }: Props) => {
  return (
    <div className="content-center">
      <h1>{title || "Gifs App"}</h1>
      <p>{subtitle || "Search for your favorite GIFs"}</p>
    </div>
  );
};
