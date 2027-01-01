import InfoBox from '../InfoBox/InfoBox';
import './NutritionTable.css';

function NutritionTable({ rows }) {
  return (
    // Eyni boz qutu, amma text vermirik, yalnız başlıq olur
    <InfoBox title="Qida tərkibi">
      <div className="nutrition-table">
        <p className="nutrition-table__row nutrition-table__head">
          <span>Qida tərkibi</span>
          <span>hər 250 ml üçün</span>
        </p>

        <div className="nutrition-table__body">
          {rows.map((row) => (
            <p key={row.name} className="nutrition-table__row">
              <span>{row.name}</span>
              <span>{row.value}</span>
            </p>
          ))}
        </div>

        <p className="nutrition-table__note">GD= Gündəlik Dəyər</p>
      </div>
    </InfoBox>
  );
}

export default NutritionTable;