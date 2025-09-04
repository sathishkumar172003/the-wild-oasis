import supabase, { supabaseUrl } from "./supabase";

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.log(error);
    throw new Error(error);
  }

  return data;
}


export async function deleteCabin(id) {
  const { error } = await supabase
  .from('cabins')
  .delete()
  .eq('id', id);
  
  if (error) {
    console.log(error);
    throw new Error(error);
  }

  return true;

}


export async  function createEditCabin(newCabin, id = null) {
  
  let hasImagePath = false

  // user can give new image object.
  if(typeof newCabin?.image == "string" && newCabin?.image?.startsWith(supabaseUrl)) {
    hasImagePath = true
  } 

  const imageName = `${Math.random()}-${newCabin.image?.name}`.replaceAll('/','');

  const imagePath = hasImagePath ? newCabin.image : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;
  
  

  let query = supabase.from('cabins');

  if(id) query = query.update({...newCabin}).eq('id', id);
  else query  = query.insert([{...newCabin, image: imagePath}])

  const {data, error} = await query.select().single();


  if (error) {
    console.log(error);
    throw new Error(error);
  }

  if(hasImagePath) return data;

  // 2. upload the image 
  if(typeof newCabin.image != "string"){
    const {  error : storageError } = await supabase
    .storage
    .from('cabin-images')
    .upload(imageName, newCabin.image);
  
    if(storageError) {
      const {error : deleteError } = await supabase
      .from('cabins')
      .delete()
      .eq('id', data.id);
  
      if(deleteError) throw new Error('Failed to upload the cabin image');
    }
  }


  return data;
}