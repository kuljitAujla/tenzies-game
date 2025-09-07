export default function Die({ value, onClick, isFrozen }) {


  const styles = {
    backgroundColor: isFrozen ? "#59e391" : "white"
  }

  return (
    <button style={styles} className="die" onClick={onClick}
    aria-label={`Dice with value of ${value}, ${isFrozen ? "frozen" : "not frozen"}`}>{value}</button>
  )
}