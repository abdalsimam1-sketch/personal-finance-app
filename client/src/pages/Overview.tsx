import { Link } from "react-router-dom";
import { useGetOverview } from "../hooks/overview/useGetOverview";
import rigthCaret from "../assets/icon-caret-right.svg";
import potIcon from "../assets/icon-pot.svg";
import { Pie, PieChart, ResponsiveContainer } from "recharts";
import { formatDate } from "../utils/formatDate";
import { OverviewSkeleton } from "../components/OverviewSkeleton";
import { ErrorMessage } from "../components/ErrorMessage";

export const Overview = () => {
  const { getOverviewQuery } = useGetOverview();
  const overview = getOverviewQuery?.data?.data;

  const budgetData =
    overview?.budgets?.budgetsSummary?.map((item) => ({
      ...item,
      max: Number(item.max),
      fill: `var(--color-${item.color})`,
    })) ?? [];

  if (getOverviewQuery.isLoading) {
    return <OverviewSkeleton />;
  }
  if (getOverviewQuery.isError) {
    return (
      <div className="flex justify-center items-center h-screen">
        <ErrorMessage
          error={
            getOverviewQuery.error?.response?.data?.message ||
            "Something went wrong"
          }
        />
      </div>
    );
  }
  return (
    <div className="px-5 pb-10 flex flex-col gap-5 min-h-full">
      <h1 className="text-heading">Overview</h1>
      <div className="flex flex-col gap-5 md:flex-row md:justify-between">
        <section className="rounded shadow p-5 bg-gray-900 text-white flex-1">
          <p>Current Balance</p>
          <h1 className="text-heading">
            ₦{overview?.currentBalance?.toLocaleString()}
          </h1>
        </section>
        <section className="rounded shadow p-5 bg-white flex-1">
          <p>Income</p>
          <h1 className="text-heading">₦{overview?.income.toLocaleString()}</h1>
        </section>
        <section className="rounded shadow p-5 bg-white flex-1">
          <p>Expenses</p>
          <h1 className="text-heading">
            ₦{overview?.expenses.toLocaleString()}
          </h1>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
        <section className="flex flex-col gap-5">
          <div className="pots-section rounded shadow bg-white p-5 flex flex-col gap-3 ">
            <div className="flex items-center justify-between">
              <h2 className="text-subheading">Pots</h2>
              <Link
                to="/pots"
                className="text-captions text-gray-500 flex gap-2"
              >
                <p> See all</p> <img src={rigthCaret} alt="" />
              </Link>
            </div>
            <div className="grid lg:grid-cols-2 gap-3">
              <div className="rounded bg-beige-100 p-4 shadow">
                {overview?.pots.potsSummary.length === 0 ? (
                  <div className="m-5 flex justify-center items-center">
                    <p className="text-captions text-gray-500">No Pots yet</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={potIcon} alt="" />
                    </div>
                    <div>
                      {" "}
                      <p className="text-gray-500">Total Saved</p>
                      <h1 className="text-heading">
                        ₦{overview?.pots.potsTotal.toLocaleString()}
                      </h1>
                    </div>
                  </div>
                )}
              </div>
              {overview?.pots.potsSummary.length === 0 ? (
                <div className="grid grid-cols-2 gap-4 animate-pulse">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div className="flex items-center gap-5" key={index}>
                      <div className="h-[2rem] w-[0.3rem] rounded bg-gray-300"></div>
                      <div className="flex flex-col gap-1">
                        <div className="bg-grey-300 w-[5rem] h-[0.5rem] rounded"></div>
                        <div className="bg-grey-300 w-[5rem] h-[0.5rem] rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2">
                  {overview?.pots?.potsSummary?.map((item) => (
                    <div className="flex items-center gap-5" key={item.id}>
                      <div
                        className="h-[2rem] w-[0.3rem] rounded"
                        style={{
                          backgroundColor: `var(--color-${item.color})`,
                        }}
                      ></div>
                      <div>
                        <p className="text-gray-500 text-captions">
                          {item.name}
                        </p>
                        <p> ₦{Number(item.totalSaved).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="transactions-section rounded shadow bg-white p-3 flex-1">
            <div className="flex items-center justify-between border-b border-gray-300">
              {" "}
              <h2 className="text-subheading">Transactions</h2>
              <Link
                to="/transactions"
                className="text-captions text-gray-500 flex gap-2"
              >
                <p> See all</p> <img src={rigthCaret} alt="" />
              </Link>
            </div>

            {overview?.transactions.transactionsSummary.length === 0 ? (
              <div className="flex justify-center items-center h-[10rem]">
                <p className="text-captions text-gray-500">
                  No transactions yet
                </p>
              </div>
            ) : (
              <div>
                {overview?.transactions?.transactionsSummary.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b border-gray-300 p-2"
                  >
                    <p className="font-bold">{item.name}</p>
                    <div>
                      <p
                        className={` ${item.type === "addition" ? "text-green" : "text-red"} font-bold`}
                      >
                        ₦{Number(item.amount).toLocaleString()}
                      </p>
                      <p className="text-captions text-gray-500">
                        {formatDate(item.date)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="flex flex-col gap-5">
          <div className="budgets-section rounded shadow bg-white p-3">
            <div className="flex items-center justify-between">
              <h2 className="text-subheading">Budgets</h2>
              <Link
                to="/budgets"
                className="text-captions text-gray-500 flex gap-2"
              >
                <p> See all</p> <img src={rigthCaret} alt="" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div>
                <div className="relative">
                  {overview?.budgets.budgetsSummary.length === 0 ? (
                    <div className="h-[20rem] w-full flex items-center justify-center">
                      <div className="h-[11rem] w-[11rem] rounded-full border-[1.5rem] border-gray-200"></div>
                    </div>
                  ) : (
                    <div className="h-[20rem] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={budgetData}
                            dataKey="max"
                            nameKey="category"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={2}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  <div className="absolute inset-0 flex flex-col items-center justify-center ">
                    <p className="font-bold">
                      ₦
                      {Number(
                        overview?.budgets.budgetsTotalSpent,
                      ).toLocaleString("en-NG", {
                        notation: "compact",
                        maximumFractionDigits: 1,
                      })}
                    </p>
                    <p className="text-captions text-gray-500">
                      of ₦
                      {Number(overview?.budgets.budgetsTotalMax).toLocaleString(
                        "en-NG",
                        {
                          notation: "compact",
                          maximumFractionDigits: 1,
                        },
                      )}{" "}
                      limit
                    </p>
                  </div>
                </div>
              </div>

              {overview?.budgets.budgetsSummary.length === 0 ? (
                <div className="grid grid-cols-2 gap-4 animate-pulse self-center">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div className="flex items-center gap-5" key={index}>
                      <div className="h-[2rem] w-[0.3rem] rounded bg-gray-300"></div>
                      <div className="flex flex-col gap-1">
                        <div className="bg-grey-300 w-[5rem] h-[0.5rem] rounded"></div>
                        <div className="bg-grey-300 w-[5rem] h-[0.5rem] rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2  p-5 md:p-0 self-center">
                  {overview?.budgets.budgetsSummary.map((item) => (
                    <div className="flex items-center gap-5" key={item.id}>
                      <div
                        className="h-[2rem] w-[0.3rem] rounded"
                        style={{
                          backgroundColor: `var(--color-${item.color})`,
                        }}
                      ></div>
                      <div>
                        <p className="text-gray-500 capitalize text-captions">
                          {item.category}
                        </p>
                        <p> ₦{Number(item.max).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bills-section rounded shadow bg-white p-3 flex-1 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              {" "}
              <h2 className="text-subheading">Recurring Bills</h2>
              <Link
                to="/recurring-bills"
                className="text-captions text-gray-500 flex gap-2"
              >
                <p> See all</p> <img src={rigthCaret} alt="" />
              </Link>
            </div>
            <div className="flex flex-col flex-1 gap-3">
              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-green border-l-5 flex items-center justify-between">
                <p className="text-gray-500">Paid Bills</p>
                <p className="font-bold">
                  ₦{overview?.recurringBills.paid.toLocaleString()}
                </p>
              </div>
              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-peach border-l-5 flex items-center justify-between">
                <p className="text-gray-500">Total Upcoming</p>
                <p className="font-bold">
                  ₦{overview?.recurringBills.upcoming.toLocaleString()}
                </p>
              </div>
              <div className="p-5 bg-beige-100 rounded shadow flex-1 border-l-cyan border-l-5 flex items-center justify-between">
                <p className="text-gray-500">Due Soon</p>
                <p className="font-bold">
                  ₦{overview?.recurringBills.dueSoon.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
