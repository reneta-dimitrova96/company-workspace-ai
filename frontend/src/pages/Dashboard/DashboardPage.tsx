import {
    Box,
    Button,
    Card,
    CardContent,
    Grid,
    Stack,
    Typography
} from "@mui/material";
import TicketsOverview from "../../components/dashboard/TicketsOverview";

const DashboardPage = () => {
    return (<Box>
        <Stack direction={{xs: "column", sm: "row"}}
               spacing={2}
               sx={{
                   justifyContent: "space-between",
                   alignItems: {xs: "stretch", sm: "center"}
               }}>
            <div>
                <Typography variant="h5" component="h1">
                    Workspace Overview
                </Typography>
                <Typography>
                    Tickets, ideas and team activity
                </Typography>
            </div>
            <Stack direction="row" spacing={2}>
                <Button variant="contained" size="small">
                    + New Ticket
                </Button>
                <Button variant="outlined" size="small">
                    + New Idea
                </Button>
            </Stack>
        </Stack>
        <Grid container rowSpacing={2} columnSpacing={{xs: 1, sm: 2, md: 3}} sx={{mt: 3}}>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{borderRadius: 3, height: "100%"}}
                >
                    <CardContent>
                        <Typography variant="h6">
                            Open Tickets
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{borderRadius: 3, height: "100%"}}
                >
                    <CardContent>
                        <Typography variant="h6">
                            In Progress
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{borderRadius: 3, height: "100%"}}
                >
                    <CardContent>
                        <Typography variant="h6">
                            Completed
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{borderRadius: 3, height: "100%"}}
                >
                    <CardContent>
                        <Typography variant="h6">
                            Ideas in Review
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
        <TicketsOverview/>
    </Box>)
}

export default DashboardPage;