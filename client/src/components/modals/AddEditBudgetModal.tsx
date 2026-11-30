import { useEffect, useRef } from "react";
import close from "../../assets/icon-close-modal.svg";
import { Input } from "../Input";
import { CATEGORY, COLOR } from "../../data/categoryAndColor";
import { useForm } from "react-hook-form";
import type { BudgetFormType } from "../../types/BudgetType";
import { useAddBudget } from "../../hooks/budgets/useAddBudget";
import { formatCategory } from "../../utils/formatCategory";

export const AddEditBudgetModal = ({
  modalOpen,
  closeModal,
  mode,
  takenCategories,
  takenColors,
}: {
  modalOpen: boolean;
  closeModal: () => void;
  mode: "add" | "edit";
  takenCategories: Set<string>;
  takenColors: Set<string>;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (modalOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [modalOpen]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BudgetFormType>();
  const { addBudgetMutation } = useAddBudget();

  const onSubmit = (budgetForm: BudgetFormType) => {
    addBudgetMutation.mutate(budgetForm);
  };

  return (
    <dialog
      onClose={closeModal}
      ref={dialogRef}
      className="outline-0 m-auto w-[min(95vw,500)] border border-gray-300 rounded p-5"
    >
      <section className="flex justify-between items-center">
        <h1 className="text-heading">Add New Budget</h1>
        <img
          src={close}
          alt="close icon"
          onClick={closeModal}
          className="cursor-pointer"
        />
      </section>

      <section>
        <p className="text-gray-500 text-captions">
          Choose a category to set a spending budget. These categories can help
          you monitor spending.
        </p>
      </section>

      <form
        className="flex flex-col gap-3 capitalize"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <div className="flex justify-between items-center">
            <label htmlFor="category">Budget Category</label>
            {errors.category && (
              <p className="font-bold text-red text-captions">
                {errors.category.message}
              </p>
            )}
          </div>
          <select
            {...register("category", {
              required: "Category is required",
            })}
            id="category"
            className={`p-1 rounded w-full border border-gray-300 ${errors.category ? "border-red" : ""} capitalize`}
          >
            <option value="">Choose Category</option>
            {CATEGORY.map((item) => (
              <div key={item} className="capitalize">
                <option value={item} disabled={takenCategories.has(item)}>
                  {formatCategory(item.charAt(0).toUpperCase() + item.slice(1))}
                </option>
              </div>
            ))}
          </select>
        </div>
        <Input
          error={errors?.max?.message}
          label="Maximum Spend"
          type="number"
          placeholder=" e.g ₦2,000"
          {...register("max", {
            required: "Maximim spend is required",
            valueAsNumber: true,
          })}
        />
        <div>
          <div className="flex justify-between items-center">
            <label htmlFor="color">Color</label>
            {errors.color && (
              <p className="font-bold text-red text-captions">
                {errors.color.message}
              </p>
            )}
          </div>
          <select
            {...register("color", {
              required: "Color is required",
            })}
            id="color"
            className={`p-1 rounded w-full border border-gray-300 ${errors.color ? "border-red" : ""} capitalize`}
          >
            <option value="">Choose Color</option>
            {COLOR.map((item) => (
              <div key={item} className="capitalize">
                <option
                  value={item}
                  disabled={takenColors.has(item)}
                  className="capitalize"
                >
                  {formatCategory(item.charAt(0).toUpperCase() + item.slice(1))}
                </option>
              </div>
            ))}
          </select>
        </div>

        <button className="bg-gray-900 p-1  px-3 rounded text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
          {addBudgetMutation.isPending ? "Adding..." : "Add"}
        </button>
      </form>
    </dialog>
  );
};
