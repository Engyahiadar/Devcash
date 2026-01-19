import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function ImageAvatars(props) {
  return (
    <Stack direction="row" >
      <Avatar alt="Remy Sharp" src={props.src} />
    </Stack>
  );
}
