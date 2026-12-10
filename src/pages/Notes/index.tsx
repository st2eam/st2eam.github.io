import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import OpenInNew from '@mui/icons-material/OpenInNew';
import styles from './index.module.less';

const notesUrl = 'https://st2eam.github.io/notes/Web/?embed=true';
const standaloneNotesUrl = 'https://st2eam.github.io/notes/Web/';

const Notes: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  return (
    <Box component="section" className={styles.notesPage} aria-labelledby="notes-title">
      <Box component="header" className={styles.toolbar}>
        <Typography id="notes-title" component="h1">
          技术笔记
        </Typography>
        <a
          href={standaloneNotesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.directLink}
        >
          在新标签页打开 <OpenInNew aria-hidden="true" />
        </a>
      </Box>
      <Box className={styles.reader} aria-busy={!loaded}>
        {!loaded && (
          <p className={styles.loading} role="status">
            正在打开技术笔记…
          </p>
        )}
        <iframe title="ST2EAM 技术笔记" src={notesUrl} onLoad={() => setLoaded(true)} />
      </Box>
    </Box>
  );
};

export default Notes;
