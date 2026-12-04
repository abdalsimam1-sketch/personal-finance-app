import { useEffect, useRef } from "react";
import { Input } from "../Input";
import close from "../../assets/icon-close-modal.svg";
import { CATEGORY } from "../../data/categoryAndColor";
import { formatCategory } from "../../utils/formatCategory";
import { useForm } from "react-hook-form";
import { useAddRecurringBill } from "../../hooks/recurring bills/useAddRecurringBill";
import type { RecurringBillFormType } from "../../types/RecurringBillType";

export const AddEditRecurringBillModal = ({
  modalOpen,
  closeModal,
}: {
  modalOpen: boolean;
  closeModal: () => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { addRecurringBillMutation } = useAddRecurringBill();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RecurringBillFormType>();

  useEffect(() => {
    if (modalOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
      reset();
    }
  }, [modalOpen, reset]);

  const onSubmit = (recurringBillForm: RecurringBillFormType) => {
    addRecurringBillMutation.mutate(recurringBillForm, {
      onSuccess: () => {
        closeModal();
      },
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="rounded shadow m-auto w-[min(95vw,500px)] p-5 flex flex-col gap-3"
      onClose={closeModal}
    >
      <section>
        <div className="flex justify-between">
          <h1 className="text-heading">Add New Bill</h1>
          <img
            src={close}
            alt=""
            className="cursor-pointer"
            onClick={closeModal}
          />
        </div>
        <p className="text-captions text-gray-500">
          Add a bill that repeats every month so you can track what's paid and
          what's coming up
        </p>
      </section>

      <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
        <Input
          placeholder="Netflix..."
          label="Bill title"
          {...register("title", {
            required: "Title is required",
          })}
          type="text"
          error={errors.title?.message}
        />
        <div>
          <div className="flex justify-between items-center">
            <label htmlFor="category">Category</label>
            {errors?.category && (
              <p className="text-captions text-red font-bold">
                {errors.category?.message}
              </p>
            )}
          </div>
          <select
            {...register("category", {
              required: "Category is required",
            })}
            className={`w-full border border-gray-300 p-1 outline-0 rounded ${errors.category ? "border-red" : ""}`}
            id="category"
          >
            <option value="">Choose category</option>
            {CATEGORY.map((item) => (
              <option value={item} key={item}>
                {formatCategory(
                  item.charAt(0).toLocaleUpperCase() + item.slice(1),
                )}
              </option>
            ))}
          </select>
        </div>
        <Input
          placeholder="15"
          label="Due Day of the month"
          {...register("dueDay", {
            required: "Due day is required",
            valueAsNumber: true,
          })}
          error={errors.dueDay?.message}
          type="number"
        />
        <Input
          placeholder="₦2,000"
          label="Amount"
          {...register("amount", {
            required: "Amount is required",
            valueAsNumber: true,
          })}
          error={errors.amount?.message}
          type="number"
        />
        <button
          className="rounded bg-gray-900 text-white p-1 px-4 cursor-pointer w-full disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={addRecurringBillMutation.isPending}
        >
          {addRecurringBillMutation.isPending ? "Adding..." : "Add"}
        </button>
      </form>
    </dialog>
  );
};
