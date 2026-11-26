import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import FireTruckIcon from '@mui/icons-material/FireTruck';
import PetsIcon from '@mui/icons-material/Pets';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import CarCrashIcon from '@mui/icons-material/CarCrash';
import PhoneIcon from '@mui/icons-material/Phone';
import EmCard from './emergency_card';
import { Grid } from "@mui/material";
import './App.css'

const emergencyContact = {
  police: 999,
  hospital: 330,
  traffic: 777,
  fire: 998,
  animals: 866,
  boombs: 60666,
}

function App() {
  return (
    <>
      <div id="center">
        <a href='tel:911' className="sos" target="_blank">
          SOS
        <h2 style={{marginBottom:"5px"}}>الطوارئ العامة</h2>
        <PhoneIcon fontSize='medium'></PhoneIcon>
        </a>
      </div>
      <Grid container spacing={1}>
        <EmCard title="الشرطة" icon={<LocalPoliceIcon fontSize='large'></LocalPoliceIcon>} phone={emergencyContact.police}></EmCard>
        <EmCard title="الإسعاف" icon={<BloodtypeIcon fontSize='large'></BloodtypeIcon>} phone={emergencyContact.hospital}></EmCard>
        <EmCard title="حرائق" icon={<FireTruckIcon fontSize='large'></FireTruckIcon>} phone={emergencyContact.fire}></EmCard>
        <EmCard title="حيوانات" icon={<PetsIcon fontSize='large'></PetsIcon>} phone={emergencyContact.animals}></EmCard>
        <EmCard title="متفجرات" icon={<ReportProblemIcon fontSize='large'></ReportProblemIcon>} phone={emergencyContact.boombs}></EmCard>
        <EmCard title="حوادث" icon={<CarCrashIcon fontSize='large'></CarCrashIcon>} phone={emergencyContact.traffic}></EmCard>
      </Grid>
    </>
  )
}

export default App
