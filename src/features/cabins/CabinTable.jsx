import { useSearchParams } from "react-router-dom";
import Menus from "../../ui/Menus";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import CabinRow from "./CabinRow";
import { useCabins } from "./useCabins";




function CabinTable(){

  const {isLoading, cabins} = useCabins();
  const [searchParams] = useSearchParams();
  
  if(isLoading) return <Spinner />

  let filteredCabins = [];
  const filterValue = searchParams.get('discount') || "all";
  const sortValue = searchParams.get('sortBy') || "startDate-desc";

  if(filterValue == "all") filteredCabins = cabins;
  if(filterValue == "no-discount") filteredCabins = cabins.filter(cabin => cabin.discount <= 0)
  if(filterValue == "with-discount") filteredCabins = cabins.filter(cabin => cabin.discount > 0)

  const [field, direction] = sortValue.split('-');
  const modifier = direction == "asc" ? 1 : -1;

  function compare(a,b) {
    return (a[field] -b[field]) * modifier
  }

  const sortedCabins = filteredCabins.sort(compare);

  return <>
  <Menus>
    <Table columns=" 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
      <Table.Header role="row">
        <div> </div>
        <div> Cabin </div>
        <div> capacity </div>
        <div> price </div>
        <div> Discount </div>
        <div> </div>
      </Table.Header>
      <Table.Body  data={sortedCabins} render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} /> }/>
    </Table>
    </Menus>
  </>

}

export default CabinTable;
