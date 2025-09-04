import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import useSettings from './useSettings';
import Spinner from "../../ui/Spinner";
import { useUpdateSetting } from './useUpdateSetting';

function UpdateSettingsForm() {

  const {isLoading, settings : {breakfastPrice, maxBookingLength, minBookingLength, maxGuestsPerBooking} = {}} = useSettings();

  const {isUpdating, updateSetting} = useUpdateSetting();


  const handleUpdate = (e, field) => updateSetting({[field] :e.target.value})


  if(isLoading) return <Spinner />
  return (
    <Form>
      <FormRow label='Minimum nights/booking'>
        <Input type='number' id='min-nights' defaultValue={minBookingLength}
        onBlur={(e) => handleUpdate(e, 'minBookingLength') }
        isDisabled={isUpdating}
        />
      </FormRow>
      <FormRow label='Maximum nights/booking'>
        <Input type='number' id='max-nights'  defaultValue={maxBookingLength}
        onBlur={(e) => handleUpdate(e, 'maxBookingLength')}
        isDisabled={isUpdating}
        />
      </FormRow>
      <FormRow label='Maximum guests/booking'>
        <Input type='number' id='max-guests' 
        defaultValue={maxGuestsPerBooking} 
        onBlur={e => handleUpdate(e, 'maxGuestsPerBooking')}
        isDisabled={isUpdating}
        />
      </FormRow>
      <FormRow label='Breakfast price'>
        <Input type='number' id='breakfast-price' defaultValue={breakfastPrice}
            onBlur={e => handleUpdate(e, 'breakfastPrice')}
            isDisabled={isUpdating}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
