import '../src/style.css'
import PhoneIcon from '@mui/icons-material/Phone';
import { Grid } from '@mui/material';
export default function EmCard({ title, icon, phone }) {
     return (
          <Grid className="cont" size={{ xs: 6, md: 4 }} id="center" style={{ backgroundColor: '#fff', borderRadius: "12px", color: "#db182b" }}>
               {icon}
               <h2>{title}</h2> 
               <a className='telephone' target="_blank" href={`tel:${{ phone }.phone}`}>
                    <PhoneIcon fontSize='large' color="action" ></PhoneIcon>
               </a>
          </Grid>
     );
}