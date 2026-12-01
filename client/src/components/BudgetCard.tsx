import dots from "../assets/icon-ellipsis.svg";
import { PercentageBar } from "./PercentageBar";
import caretRight from "../assets/icon-caret-right.svg";
import { Link } from "react-router-dom";
import type { BudgetType } from "../types/BudgetType";
import type { TransactionType } from "../types/TransactionType";
import { formatDate } from "../utils/formatDate";
import { formatCategory } from "../utils/formatCategory";
import { Actions } from "./Actions";
import { useState } from "react";

export const BudgetCard = ({
  budget,
  transactions,
  onEdit,
  onDelete,
}: {
  budget: BudgetType;
  transactions: TransactionType[];
  onEdit: () => void;
  onDelete: () => void;
}) => {
  const percentage = (Number(budget.spent) / Number(budget.max)) * 100;
  const [actionsOpen, setActionsOpen] = useState(false);

  const toggleActions = () => {
    setActionsOpen((current) => !current);
  };
  return (
    <div className="w-full shadow rounded p-5 flex flex-col gap-3 bg-white ">
      <section className="flex justify-between">
        <div className="flex items-center gap-3">
          <div
            className="h-[1rem] w-[1rem]  rounded-full"
            style={{
              backgroundColor: `var(--color-${budget.color})`,
            }}
          ></div>
          <h1 className="text-heading capitalize">
            {formatCategory(budget.category)}
          </h1>
        </div>
        <div className="relative">
          <img
            src={dots}
            alt="dots icon"
            className="w-[1rem] cursor-pointer"
            onClick={toggleActions}
          />

          {actionsOpen && (
            <Actions
              feature="budget"
              onEdit={() => {
                onEdit();
                setActionsOpen(false);
              }}
              onDelete={() => {
                onDelete();
                setActionsOpen(false);
              }}
            />
          )}
        </div>
      </section>
      <section>
        <p className="text-captions text-gray-500">
          Maximum of ₦ {Number(budget.max).toLocaleString()}
        </p>
      </section>

      <section>
        <PercentageBar
          color={budget.color}
          percentage={percentage}
          containerHeight={20}
          innerHeight={20}
        />
      </section>

      <section className="grid grid-cols-2">
        <section className="flex items-center gap-3">
          <div
            className=" h-[2rem] w-[0.3rem] rounded"
            style={{
              backgroundColor: `var(--color-${budget.color})`,
            }}
          ></div>
          <div>
            <p className="text-captions text-gray-500">Spent</p>
            <p
              className={`text-captions font-bold ${budget.remaining === 0 ? "text-red" : ""}`}
            >
              ₦{Number(budget.spent).toLocaleString()}
            </p>
          </div>
        </section>

        <section className="flex items-center gap-3">
          <div className="bg-beige-100 h-[2rem] w-[0.3rem] rounded"></div>
          <div>
            <p className="text-captions text-gray-500">Remaining</p>
            <p className="text-captions font-bold">
              ₦{Number(budget.remaining).toLocaleString()}
            </p>
          </div>
        </section>
      </section>

      <section className="p-5 bg-beige-100 min-h-[15rem] rounded">
        {transactions.length > 0 && (
          <>
            <div className="flex justify-between items-center ">
              <h2 className="text-subheading">Latest Spending</h2>
              <Link
                to="/transactions"
                className="flex gap-3 text-captions items-center"
              >
                <span className="text-gray-500">See All</span>{" "}
                <img src={caretRight} alt="" />
              </Link>
            </div>
            <div className="border-b border-gray-300"></div>
          </>
        )}

        {transactions?.length === 0 && (
          <div className="text-captions text-gray-500 flex justify-center items-center h-[10rem]">
            <p>No transactions found, please add a few</p>
          </div>
        )}

        {transactions?.map((item) => (
          <div
            key={item.id}
            className="p-3 border-b border-gray-300 text-captions flex justify-between items-center"
          >
            <div>
              <p className="font-bold">{item.name}</p>
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-red">
                -₦{Number(item.amount).toLocaleString()}
              </p>
              <p className="text-gray-500">{formatDate(item.date)}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
