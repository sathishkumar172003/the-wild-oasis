/* eslint-disable react/prop-types */
import { useForm } from "react-hook-form";


import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { useEditCabin } from "./useEditCabin";
import { useCreateCabin } from "./useCreateCabin";


function CreateCabinForm({cabinToEdit = {}, onModalClose }) {

  const {id: editId} = cabinToEdit;

  const isEditSession = Boolean(editId);

  const {register, handleSubmit, reset, formState, getValues} = useForm({
    defaultValues: isEditSession ? cabinToEdit : {}
  });

  const {errors} = formState;
  

  const {createCabin,isCreating} = useCreateCabin();

  const {editCabin, isEditing} = useEditCabin();

  const isProcessing = isCreating || isEditing;

  const onSubmit = (data) => {
    const editData = {...data,image : typeof data?.image == "string" ? data.image : data.image[0] };
    if(isEditSession) editCabin({editData, editId}, {
      onSuccess: () => onModalClose ? onModalClose() : null
    })
    else createCabin({...data, image: data.image[0]}, {
      onSuccess: () => {reset(); onModalClose && onModalClose()}
    });
  } 

  return (
    <Form  onSubmit={handleSubmit(onSubmit)}
    type={onModalClose ? "modal": "regular"}
    >

      <FormRow label={"Cabin Row"} error={errors?.name?.message}  >
      <Input type="text"  {...register('name', {
          required: "This Field is required"
        })} />
      </FormRow>


      <FormRow label={"Maximum capacity"} error={errors?.maxCapacity?.message}>

        <Input type="number" id="maxCapacity" {...register('maxCapacity', {
          required: "This Field is required",
          min: {
            value: 1,
            message: "capacity should be greater than 1"
          },
          max: {
            value: 10,
            message: 'capacity should be lesser than 10'
          }
        })} 
        disabled={isProcessing}
        />

      </FormRow>

      <FormRow label={"Regular price"} error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" {...register('regularPrice',{
          required: "This Field is required"
        })} 
        disabled={isProcessing}
        />
      </FormRow>

      <FormRow label={"Discount"} error={errors?.discount?.message}>
     
        <Input type="number" id="discount" defaultValue={0}  {...register('discount',
          {
            required: "This Field is required",
            validate: (value) => +value <= +getValues()?.regularPrice || "discount should be less than regular price"
          }
        )}
        disabled={isProcessing}
        />
      </FormRow>

      <FormRow label={"Description for website"} error={errors?.description?.message}>
   
        <Textarea type="number" id="description" defaultValue="" {...register('description',{
          required: "This Field is required"
        })} 
        disabled={isProcessing}
        />
      </FormRow>

      <FormRow label={"Cabin photo"} >
        <FileInput id="image" accept="image/*" 
          { ...register('image', {
            required: isEditSession ? false : "This Field is required"
          })}
          disabled={isProcessing}
        />
      </FormRow>

      <FormRow>
        <Button variation="secondary" type="reset" onClick={() => onModalClose?.()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isProcessing}>{
          isEditSession ? "Edit Cabin" : "Create New Cabin  "
      } </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
