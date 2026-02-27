import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Checkbox,
  DatePicker,
  Flex,
  Grid,
  NumberInput,
  Textarea,
  TextInput,
  Field,
} from '@strapi/design-system';

import { getCurrentDate } from '../../utils/date';

const initialInput = {
  name: '',
  schedule: '',
  executeScriptFromFile: true,
  pathToScript: '',
  script: '',
  iterationsLimit: -1,
  startDate: null as string | null,
  endDate: null as string | null,
};

interface CronJobFormProps {
  initialData?: any;
  handleSubmit: (args: { input: any; setErrors: (e: any) => void }) => void;
}

export const CronJobForm = ({ initialData, handleSubmit }: CronJobFormProps) => {
  const state = initialData ? initialData : initialInput;
  const [input, setInput] = useState(state);
  const isChecked = input.executeScriptFromFile;
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const navigate = useNavigate();

  function handleInputChange(name: string, value: any) {
    setInput({ ...input, [name]: value });
    setErrors({ ...errors, [name]: null });
  }

  function handleDateChange(inputName: string, value: Date | null) {
    if (inputName === 'startDate' && value) {
      value.setHours(0, 0, 0, 0);
    }
    if (inputName === 'endDate' && value) {
      value.setHours(23, 59, 59, 999);
    }
    handleInputChange(inputName, value);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleSubmit({ input, setErrors });
  }

  return (
    <Box padding={8} background="neutral0" shadow="tableShadow" hasRadius width="100%">
      <form onSubmit={onSubmit} style={{ width: '100%' }}>
        <Flex direction="column" gap={6} width="100%">
          <Field.Root width="100%" error={errors['name'] || undefined}>
            <Field.Label>Name</Field.Label>
            <TextInput
              placeholder="cron job name"
              name="name"
              aria-label="cron job name input"
              value={input.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleInputChange('name', e.target.value)
              }
              required
            />
            {errors['name'] && <Field.Error />}
          </Field.Root>

          <Field.Root width="100%" error={errors['schedule'] || undefined}>
            <Field.Label>Schedule</Field.Label>
            <TextInput
              placeholder="cron job schedule expression"
              name="schedule"
              aria-label="cron job schedule expression input"
              value={input.schedule}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleInputChange('schedule', e.target.value)
              }
              required
            />
            {errors['schedule'] && <Field.Error />}
          </Field.Root>

          <Grid.Root gap={7} width="100%">
            <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
              <Field.Root width="100%" error={errors['startDate'] || undefined}>
                <Field.Label>Start date</Field.Label>
                <Box width="100%">
                  <DatePicker
                    placeholder={getCurrentDate()}
                    value={input.startDate ? new Date(input.startDate) : undefined}
                    onChange={(value: Date | undefined) =>
                      handleDateChange('startDate', value ?? null)
                    }
                    onClear={() => handleDateChange('startDate', null)}
                    style={{ width: '100%' }}
                  />
                </Box>
                {errors['startDate'] && <Field.Error />}
              </Field.Root>
            </Grid.Item>
            <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
              <Field.Root width="100%" error={errors['endDate'] || undefined}>
                <Field.Label>End date</Field.Label>
                <Box width="100%">
                  <DatePicker
                    placeholder={getCurrentDate()}
                    value={input.endDate ? new Date(input.endDate) : undefined}
                    onChange={(value: Date | undefined) =>
                      handleDateChange('endDate', value ?? null)
                    }
                    onClear={() => handleDateChange('endDate', null)}
                    style={{ width: '100%' }}
                  />
                </Box>
                {errors['endDate'] && <Field.Error />}
              </Field.Root>
            </Grid.Item>
          </Grid.Root>

          <Field.Root width="100%" error={errors['iterationsLimit'] || undefined}>
            <Field.Label>Iterations</Field.Label>
            <NumberInput
              placeholder="Number of iterations"
              name="iterationsLimit"
              aria-label="Number of iterations"
              value={input.iterationsLimit}
              onValueChange={(value: number | undefined) =>
                handleInputChange('iterationsLimit', value ?? -1)
              }
            />
            {errors['iterationsLimit'] && <Field.Error />}
          </Field.Root>

          <Box width="100%">
            <Checkbox
              checked={isChecked}
              onCheckedChange={(value: boolean) =>
                handleInputChange('executeScriptFromFile', value)
              }
            >
              Execute script from a file
            </Checkbox>

            <Box marginTop={4} width="100%">
              <Field.Root
                width="100%"
                error={isChecked ? errors['pathToScript'] || undefined : undefined}
              >
                <Field.Label>Path to script file</Field.Label>
                <TextInput
                  placeholder="Path to script file"
                  name="pathToScript"
                  aria-label="Path to cron job script file"
                  value={input.pathToScript}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange('pathToScript', e.target.value)
                  }
                  required={isChecked}
                  disabled={!isChecked}
                />

                {isChecked && errors['pathToScript'] && <Field.Error />}
              </Field.Root>
            </Box>
          </Box>

          <Field.Root width="100%" error={!isChecked ? errors['script'] || undefined : undefined}>
            <Field.Label>Script</Field.Label>
            <Textarea
              placeholder={'console.log("Hello World!");'}
              name="script"
              aria-label="cron job script input"
              value={input.script}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                handleInputChange('script', e.target.value)
              }
              required={!isChecked}
              disabled={isChecked}
            />
            {!isChecked && errors['script'] && <Field.Error />}
          </Field.Root>

          <Flex gap={4}>
            <Button size="L" type="submit">
              Save
            </Button>
            <Button size="L" variant="tertiary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          </Flex>
        </Flex>
      </form>
    </Box>
  );
};
