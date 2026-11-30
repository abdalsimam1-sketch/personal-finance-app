export const PercentageBar = ({
  percentage,
  color,
  containerHeight,
  innerHeight,
}: {
  percentage: number;
  color: string;
  containerHeight: number;
  innerHeight: number;
}) => {
  return (
    <section>
      <div
        className={`bg-beige-100  rounded-full border border-gray-300 flex items-center`}
        style={{ height: containerHeight }}
      >
        <div
          className={`rounded-full  `}
          style={{
            backgroundColor: `var(--color-${color})`,
            width: `${percentage}%`,
            height: innerHeight,
          }}
        ></div>
      </div>
    </section>
  );
};
