import { Button, Stack } from '@mui/material'
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded'
import SendRoundedIcon from '@mui/icons-material/SendRounded'

export default function ButtonTest() {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      flexWrap="wrap"
      useFlexGap
      role="group"
      aria-label="MUI button variant examples"
      className="button-test"
    >
      <Button type="button" variant="contained" color="error" startIcon={<DeleteRoundedIcon />}>
        Delete
      </Button>
      <Button type="button" variant="contained" color="success" startIcon={<SendRoundedIcon />}>
        Submit
      </Button>
      <Button type="button" variant="outlined" disabled>
        Disabled
      </Button>
    </Stack>
  )
}