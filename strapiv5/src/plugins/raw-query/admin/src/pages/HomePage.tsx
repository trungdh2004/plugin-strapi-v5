import { memo, useEffect, useState } from 'react';
import { Badge, Box, Button, Flex, Typography } from '@strapi/design-system';
import { Page, useFetchClient, useNotification } from '@strapi/strapi/admin';
import CodeMirror from '@uiw/react-codemirror';
import { dracula } from '@uiw/codemirror-theme-dracula';
import { sql } from '@codemirror/lang-sql';
import { PLUGIN_ID } from '../pluginId';

const STORAGE_KEY = `${PLUGIN_ID}_code`;

const HomePage = memo(() => {
  const { toggleNotification } = useNotification();
  const { post } = useFetchClient();

  const [code, setCode] = useState('SELECT * FROM admin_users LIMIT 1;');
  const [tableData, setTableData] = useState<Record<string, any>[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [executing, setExecuting] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved.length) setCode(saved);
  }, []);

  const onChange = (value: string) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setCode(value);
  };

  const executeQuery = async () => {
    setExecuting(true);
    setTableData(null);
    setError(null);

    try {
      const { data: response } = await post(`/${PLUGIN_ID}/execute`, {
        code: code.replace(/(\r\n|\n|\r)/g, ' '),
      });

      if (response.ok === false) {
        setError(response.response?.error || 'Unknown error');
        toggleNotification({
          type: 'warning',
          message: 'There was an error executing your query.',
        });
      } else {
        setTableData(response.response?.result ?? []);
        toggleNotification({
          type: 'success',
          message: 'Query successfully executed.',
        });
      }
    } catch (err: any) {
      setError(err.message);
      toggleNotification({
        type: 'warning',
        message: 'There was an error executing your query.',
      });
    } finally {
      setExecuting(false);
    }
  };

  const getTableHeaders = (data: Record<string, any>) => Object.keys(data);
  const getTableRows = (data: Record<string, any>[]) => data.map((row) => Object.values(row));

  const handleDownloadCSV = () => {
    if (!Array.isArray(tableData) || !tableData.length) return;

    const headersCsv = getTableHeaders(tableData[0]);
    const rowsCsv = getTableRows(tableData);

    const formattedDate = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `export_query_${formattedDate}.csv`;

    const csvHeader = headersCsv.join(',');
    const csvRows = rowsCsv.map((r) => r.join(',')).join('\n');
    const csvContent = `${csvHeader}\n${csvRows}`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Page.Main>
      <Box padding={8} background="neutral100" style={{}}>
        <Box paddingBottom={6}>
          <Typography variant="alpha" tag="h1">
            Raw Query
          </Typography>
          <Typography variant="epsilon" textColor="neutral600">
            Send raw SQL query strings to the database
          </Typography>
        </Box>

        <Box
          background="neutral0"
          hasRadius
          shadow="filterShadow"
          padding={4}
          marginBottom={4}
          overflow="hidden"
        >
          <CodeMirror
            extensions={[sql()]}
            theme={dracula}
            height="300px"
            style={{ fontSize: '16px' }}
            value={code}
            onChange={onChange}
          />
        </Box>

        <Flex gap={2} marginBottom={6}>
          <Button onClick={executeQuery} loading={executing} disabled={executing}>
            {executing ? 'Executing...' : 'Execute'}
          </Button>
          {Array.isArray(tableData) && tableData.length > 0 && (
            <Button variant="secondary" onClick={handleDownloadCSV}>
              Export CSV
            </Button>
          )}
        </Flex>

        {error && (
          <Box
            background="danger100"
            hasRadius
            padding={4}
            marginBottom={4}
            borderColor="danger200"
          >
            <Typography textColor="danger600" fontWeight="bold">
              SQL Error: {error}
            </Typography>
          </Box>
        )}

        {Array.isArray(tableData) && tableData.length > 0 && (
          <Box background="neutral0" hasRadius shadow="filterShadow" padding={4}>
            <Flex marginBottom={4}>
              <Badge>
                {tableData.length} Row{tableData.length > 1 ? 's' : ''}
              </Badge>
            </Flex>
            <div
              style={{
                overflow: 'auto',
                maxWidth: '100%',
              }}
            >
              <table style={{ borderCollapse: 'collapse', width: 'max-content', minWidth: '100%' }}>
                <thead>
                  <tr>
                    {getTableHeaders(tableData[0]).map((th, index) => (
                      <th
                        key={`th_${index}`}
                        style={{
                          padding: '8px 12px',
                          textAlign: 'left',
                          fontWeight: 'bold',
                          whiteSpace: 'nowrap',
                          borderBottom: '2px solid #dcdce4',
                          background: '#f6f6f9',
                          position: 'sticky',
                          top: 0,
                          zIndex: 1,
                        }}
                      >
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getTableRows(tableData).map((tr, rowIndex) => (
                    <tr key={`tr_${rowIndex}`} style={{ borderBottom: '1px solid #eaeaef' }}>
                      {tr.map((td, colIndex) => (
                        <td
                          key={`td_${rowIndex}_${colIndex}`}
                          style={{
                            padding: '8px 12px',
                            whiteSpace: 'nowrap',
                            fontSize: '14px',
                          }}
                        >
                          {String(td)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Box>
        )}

        {Array.isArray(tableData) && tableData.length === 0 && !error && (
          <Box background="neutral0" hasRadius shadow="filterShadow" padding={4}>
            <Typography textColor="neutral600">
              Query executed successfully. No rows returned.
            </Typography>
          </Box>
        )}
      </Box>
    </Page.Main>
  );
});

HomePage.displayName = 'HomePage';

export { HomePage };
