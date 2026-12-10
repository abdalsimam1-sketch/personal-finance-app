import { useState } from "react";
import { useGetRecurringBills } from "../hooks/recurring bills/useGetRecurringBills";
import recurringBillIcon from "../assets/icon-recurring-bills.svg";
import { Input } from "../components/Input";
import searchIcon from "../assets/icon-search.svg";
import due from "../assets/icon-bill-due.svg";
import paid from "../assets/icon-bill-paid.svg";
import rightCaret from "../assets/icon-caret-right.svg";
import leftCaret from "../assets/icon-caret-left.svg";
import { RecurringBillsSkeleton } from "../components/RecurringBillsSkeleton";
import { ErrorMessage } from "../components/ErrorMessage";
import { AddEditRecurringBillModal } from "../components/modals/AddEditRecurringBillModal";
import { dateSuffix } from "../utils/dateSuffix";
import { DeleteModal } from "../components/modals/DeleteModal";
import { useDeleteRecurringBill } from "../hooks/recurring bills/useDeleteRecurringBill";
import type { RecurringBillType } from "../types/RecurringBillType";

export const RecurringBills = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState<RecurringBillType | null>(
    null,
  );

  const { getRecurringBillsQuery } = useGetRecurringBills({
    page,
    limit: 10,
    search,
  });
  const { deleteRecurringBillMutation } = useDeleteRecurringBill();

  const data = getRecurringBillsQuery.data?.data;

  const next = () => {
    setPage((current) =>
      current >= (data?.totalPages ?? 1) ? current : current + 1,
    );
  };

  const prev = () => {
    setPage((current) => (current <= 1 ? 1 : current - 1));
  };

  const [addEditModalOpen, setAddEditModalOpen] = useState(false);

  if (
    getRecurringBillsQuery?.isLoading ||
    deleteRecurringBillMutation.isPending
  ) {
    return (
      <div className="p-5">
        <RecurringBillsSkeleton />
      </div>
    );
  }

  if (getRecurringBillsQuery.isError) {
    return (
      <div className="h-[50rem] flex justify-center items-center">
        <ErrorMessage
          error={
            getRecurringBillsQuery.error?.response?.data?.message ||
            "Something went wrong"
          }
        />
      </div>
    );
  }

  return (
    <div className="px-5 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-heading">Recurring Bills</h1>
        <button
          className="rounded bg-gray-900 text-white p-1 px-4 cursor-pointer"
          onClick={() => {
            setAddEditModalOpen(true);
          }}
        >
          + Add New Bill
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        <section className="flex flex-col md:flex-row lg:flex-col gap-5 lg:w-1/3">
          <div className="text-white bg-gray-900 w-full rounded p-5 flex flex-col gap-3 ">
            <img src={recurringBillIcon} alt="" className="w-[2rem]" />
            <h2 className="text-subheading">Total Bills</h2>
            <h1 className="text-heading">
              ₦{Number(data?.totalBills).toLocaleString()}
            </h1>
          </div>
          <div className="text-black bg-white w-full rounded p-5">
            <p className="font-bold">Summary</p>
            <div className="flex justify-between items-center border-b border-gray-300 py-3">
              <p className="text-gray-500">Paid Bills</p>
              <p className="font-bold">
                {data?.paidCount}(₦{Number(data?.paid).toLocaleString()})
              </p>
            </div>
            <div className="flex justify-between items-center  border-b border-gray-300 py-3">
              <p className="text-gray-500">Total Upcoming</p>
              <p className="font-bold">
                {data?.upcomingCount}(₦
                {Number(data?.upcoming).toLocaleString()})
              </p>
            </div>
            <div className="flex justify-between items-center  border-b border-gray-300 py-3 text-red">
              <p>Due Soon </p>
              <p className="font-bold">
                {data?.dueSoonCount}(₦{Number(data?.dueSoon).toLocaleString()})
              </p>
            </div>
          </div>
        </section>
        <section className="bg-white rounded  min-h-[30rem] lg:min-h-[50rem] lg:flex-1 p-5 flex flex-col gap-3">
          <div className="w-full md:max-w-[25rem] relative">
            <Input
              label=""
              placeholder="Search bills by name.."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            <img
              src={searchIcon}
              alt="seacrh icon"
              className="absolute right-3 top-2"
            />
          </div>
          <div className="flex justify-between md:grid md:grid-cols-[1fr_1fr_auto] pb-1 border-b border-gray-300 text-gray-500">
            <p>Bill Title</p>
            <p className="hidden md:flex">Due Date</p>
            <p>Amount</p>
          </div>

          <div>
            {(data?.bills?.length ?? 0) > 0 ? (
              data?.bills?.map((item) => (
                <div
                  className="flex  items-center justify-between md:grid md:grid-cols-[1fr_1fr_auto] p-3 border-b border-gray-300 cursor-pointer"
                  key={item.id}
                  onClick={() => {
                    setDeleteModalOpen(true);
                    setSelectedBill(item);
                  }}
                >
                  <div>
                    <p className="font-bold">{item.title}</p>{" "}
                    <div className="md:hidden text-captions  text-green flex gap-3">
                      <p>
                        Monthly - {item.dueDay}
                        {dateSuffix(item.dueDay)}
                      </p>
                      {item.status !== "upcoming" && (
                        <img src={item.status === "paid" ? paid : due} alt="" />
                      )}
                    </div>
                  </div>
                  <div className="hidden md:flex text-captions text-green  gap-3">
                    <p>
                      Monthly - {item.dueDay}
                      {dateSuffix(item.dueDay)}
                    </p>
                    {item.status !== "upcoming" && (
                      <img src={item.status === "paid" ? paid : due} alt="" />
                    )}
                  </div>
                  <p className="font-bold">
                    ₦{Number(item.amount).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center min-h-[25rem]">
                <p className="text-captions text-gray-500">
                  {" "}
                  No recurring bills found
                </p>
              </div>
            )}
          </div>

          {(data?.bills?.length ?? 0) > 0 && (
            <div className="flex gap-5 mt-auto self-end text-captions">
              <img
                src={leftCaret}
                alt="left caret"
                className="caret cursor-pointer w-[0.5rem]"
                onClick={prev}
              />
              <span>
                Page {page} of {data?.totalPages}
              </span>
              <img
                src={rightCaret}
                alt="rigth caret"
                className="caret cursor-pointer w-[0.5rem]"
                onClick={next}
              />
            </div>
          )}
        </section>
      </div>
      {addEditModalOpen && (
        <div>
          <AddEditRecurringBillModal
            closeModal={() => setAddEditModalOpen(false)}
            modalOpen={addEditModalOpen}
          />
        </div>
      )}
      {deleteModalOpen && (
        <DeleteModal
          feature="recurring bill"
          deleteModalOpen={deleteModalOpen}
          closeDeleteModal={() => setDeleteModalOpen(false)}
          deleteFunction={() => {
            if (!selectedBill) {
              return;
            }
            deleteRecurringBillMutation.mutate(selectedBill?.id, {
              onSuccess: () => {
                setDeleteModalOpen(false);
              },
            });
          }}
          buttonDisabled={deleteRecurringBillMutation.isPending}
        />
      )}
    </div>
  );
};
