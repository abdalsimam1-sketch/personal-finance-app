import { useEffect, useRef, useState } from "react";
import { Input } from "../Input";
import close from "../../assets/icon-close-modal.svg";
import { categoryOptions } from "../../data/categories";
import { useForm } from "react-hook-form";
import type { TransactionType } from "../../types/TransactionType";
import { useAddTransaction } from "../../hooks/transactions/useAddTransaction";
import { useEditTransaction } from "../../hooks/transactions/useEditTransaction";
import { useDeleteTransactions } from "../../hooks/transactions/useDeleteTransactions";
import { DeleteModal } from "./DeleteModal";
import { useGetRecurringBills } from "../../hooks/recurring bills/useGetRecurringBills";

export const AddEditTransactionModal = ({
  modalOpen,
  closeModal,
  mode,
  selectedTransaction,
}: {
  modalOpen: boolean;
  closeModal: any;
  mode: "edit" | "add";
  selectedTransaction?: any;
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const defaultValues =
    mode === "edit"
      ? {
          name: selectedTransaction.name,
          category: selectedTransaction.category,
          type: selectedTransaction.type,
          date: selectedTransaction.date.slice(0, 10),
          amount: selectedTransaction.amount,
          recurringBillId: selectedTransaction.recurringBillId,
        }
      : {
          name: "",
          category: "",
          type: "",
          date: new Date().toLocaleDateString("en-CA"),
          recurringBillId: undefined,
        };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TransactionType>({ defaultValues });

  const { addTransactionMutation } = useAddTransaction();
  const { editTransactionMutation } = useEditTransaction();
  const { deleteTransactionMutation } = useDeleteTransactions();
  const { getRecurringBillsQuery } = useGetRecurringBills({
    page: 1,
    limit: 10,
  });

  const recurringBills = getRecurringBillsQuery?.data?.data?.bills.map(
    (item) => {
      return {
        title: item.title,
        id: item.id,
        category: item.category,
      };
    },
  );

  const onSubmit = (transactionForm: TransactionType) => {
    if (mode === "add") {
      addTransactionMutation.mutate(
        {
          ...transactionForm,
          recurringBillId:
            transactionForm.recurringBillId === ""
              ? undefined
              : transactionForm.recurringBillId,
        },
        {
          onSuccess: () => {
            reset();
            closeModal();
          },
        },
      );
    } else {
      editTransactionMutation.mutate(
        {
          payload: {
            ...transactionForm,
            recurringBillId:
              transactionForm.recurringBillId === ""
                ? undefined
                : transactionForm.recurringBillId,
          },
          transactionId: selectedTransaction.id,
        },
        {
          onSuccess: () => {
            reset();
            closeModal();
          },
        },
      );
    }
  };

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (modalOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [modalOpen]);
  return (
    <dialog
      onClose={closeModal}
      ref={dialogRef}
      className="m-auto flex flex-col p-5 w-[min(95vw,500px)] rounded"
    >
      <div className="flex justify-between items-center cursor-pointer">
        <h1 className="text-heading">
          {mode === "add" ? "Add New Transaction" : "Edit transaction"}
        </h1>
        <img
          src={close}
          alt="close icon"
          className="w-[1.5rem]"
          onClick={closeModal}
        />
      </div>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Recipient/Sender"
          placeholder="John Doe"
          {...register("name", {
            required: "Name is required",
          })}
          error={errors.name?.message}
        />
        <div className="flex flex-col">
          <div className="flex justify-between items-center">
            <label htmlFor="categories">Category</label>
            {errors.category && (
              <p className="text-red text-captions font-bold">
                {errors.category.message}
              </p>
            )}
          </div>
          <select
            {...register("category", {
              required: "Category is required",
            })}
            id="categories"
            className={`border  p-1.5 outline-0 rounded ${errors.category ? " border-red" : "border-gray-300"}`}
          >
            {categoryOptions.map((item) => (
              <div key={item.label}>
                <option value={item.value}>{item.label}</option>
              </div>
            ))}
          </select>
        </div>

        <div className="flex flex-col ">
          <label htmlFor="recurringbillsid">Recurring Bill</label>

          <select
            {...register("recurringBillId", {})}
            id="recurringbillsid"
            className={`border  p-1.5 outline-0 rounded border-gray-300 `}
          >
            <option value="">Choose Recurring Bill</option>
            {recurringBills?.map((item) => (
              <option value={item.id} key={item.id}>
                {item.title}({item.category})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-center">
            <label htmlFor="types">Type</label>
            {errors.type && (
              <p className="text-red text-captions font-bold">
                {errors.type.message}
              </p>
            )}
          </div>
          <select
            {...register("type", {
              required: "Type is required",
            })}
            id="types"
            className={`border  p-1.5 outline-0 rounded ${errors.type ? " border-red" : "border-gray-300"}`}
          >
            <option value="">Choose type</option>
            <option value="addition">Addition</option>
            <option value="withdrawal">Withdrawal</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between items-center">
              <label htmlFor="date">Date</label>
              {errors.date && (
                <p className="text-red text-captions font-bold">
                  {errors.date.message}
                </p>
              )}
            </div>
            <input
              {...register("date", {
                required: "Date is required",
              })}
              id="date"
              type="date"
              defaultValue={new Date().toLocaleDateString("en-CA")}
              className={`border py-0.8 pl-1 outline-0 h-[2rem] rounded ${errors.date ? " border-red" : "border-gray-300"} w-full`}
            />
          </div>
          <div>
            <div className="flex justify-between items-center">
              <label htmlFor="amount">Amount</label>
              {errors.amount && (
                <p className="text-red text-captions font-bold">
                  {errors.amount.message}
                </p>
              )}
            </div>

            <input
              {...register("amount", {
                required: "Amount is required",
              })}
              type="number"
              className={`border py-0.8 pl-1 outline-0 h-[2rem] rounded ${errors.type ? " border-red" : "border-gray-300"} w-full`}
              placeholder=" ₦5,000"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          {mode === "edit" && (
            <div>
              <button
                disabled={deleteTransactionMutation.isPending}
                onClick={() => setDeleteModalOpen(true)}
                className={`border border-red p-1 px-4 text-red rounded cursor-pointer `}
                type="button"
              >
                Delete
              </button>
            </div>
          )}
          <div className="flex gap-3 justify-end ml-auto">
            <button
              className="border border-grey-300 p-1 px-3 rounded cursor-pointer"
              onClick={closeModal}
              type="button"
              disabled={addTransactionMutation.isPending}
            >
              Cancel
            </button>
            <button
              disabled={
                addTransactionMutation.isPending ||
                editTransactionMutation.isPending
              }
              className={`bg-grey-900 p-1 px-5 text-white rounded cursor-pointer ${addTransactionMutation.isPending || editTransactionMutation.isPending ? "opacity-60 disabled:cursor-not-allowed" : ""}`}
              type="submit"
            >
              {mode === "add"
                ? addTransactionMutation.isPending
                  ? "Adding..."
                  : "Add"
                : editTransactionMutation.isPending
                  ? "Editing..."
                  : "Edit"}
            </button>
          </div>
        </div>
      </form>
      {deleteModalOpen && (
        <DeleteModal
          deleteModalOpen={deleteModalOpen}
          closeDeleteModal={() => setDeleteModalOpen(false)}
          feature="transaction"
          deleteFunction={() =>
            deleteTransactionMutation.mutate(selectedTransaction.id, {
              onSuccess: () => {
                setDeleteModalOpen(false);
                closeModal();
              },
            })
          }
          buttonDisabled={deleteTransactionMutation.isPending}
        />
      )}
    </dialog>
  );
};
