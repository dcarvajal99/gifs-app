interface Props {
  searches?: string[];
  onSearchClick: (search: string) => void;
}

export const PreviousSearch = ({searches, onSearchClick}: Props) => {
  return (
    <div className="previous-searches">
      <h2>Busquedas previas</h2>
      <ul className="previous-searches-list">
        {searches?.map((search, index) => (
          <li key={index} className="previous-item" 
              onClick={() => onSearchClick(search)}>
            {search}
          </li>
        ))}
      </ul>
    </div>
  );
};
