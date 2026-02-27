import React from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import get from 'lodash/get';
import {
  Grid,
  Field,
  Toggle,
  TextInput,
  NumberInput,
  Textarea,
  DatePicker,
  DateTimePicker,
  JSONInput,
} from '@strapi/design-system';

import { useMenuData } from '../../hooks/useMenuData';
import { getFieldError, getFieldName } from '../../utils';

export const FormLayout = ({ fields, gap = 5 }: { fields: any[]; gap?: number }) => {
  const { formatMessage } = useIntl();
  const { errors, handleChange, modifiedData } = useMenuData();

  return (
    <Grid.Root gap={gap} cols={12}>
      {fields.map((config: any, i: number) => {
        const { input, grid } = config;

        if (!input) {
          return <Grid.Item key={i} {...grid} />;
        }

        const fieldName = getFieldName(input.name);
        const fieldError = getFieldError(errors, input.name, fieldName);
        let fieldValue = get(modifiedData, input.name);

        const label = input.intlLabel ? formatMessage(input.intlLabel) : fieldName;
        const placeholder = input.placeholder ? formatMessage(input.placeholder) : '';

        // Handle different input types
        switch (input.type) {
          case 'bool':
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError}>
                  <Field.Label>{label}</Field.Label>
                  <Toggle
                    onLabel="True"
                    offLabel="False"
                    onChange={(e: any) =>
                      handleChange({ target: { name: input.name, value: e.target.checked } })
                    }
                    checked={!!fieldValue}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );

          case 'number':
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError}>
                  <Field.Label>{label}</Field.Label>
                  <NumberInput
                    placeholder={placeholder}
                    onValueChange={(value: any) =>
                      handleChange({ target: { name: input.name, value } })
                    }
                    value={fieldValue ?? 0}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );

          case 'textarea':
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError}>
                  <Field.Label>{label}</Field.Label>
                  <Textarea
                    placeholder={placeholder}
                    onChange={handleChange}
                    value={fieldValue ?? ''}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );

          case 'date':
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError}>
                  <Field.Label>{label}</Field.Label>
                  <DatePicker
                    onChange={(date: any) =>
                      handleChange({ target: { name: input.name, value: date } })
                    }
                    onClear={() => handleChange({ target: { name: input.name, value: null } })}
                    value={fieldValue ? new Date(fieldValue) : undefined}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );

          case 'datetime':
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError}>
                  <Field.Label>{label}</Field.Label>
                  <DateTimePicker
                    onChange={(date: any) =>
                      handleChange({ target: { name: input.name, value: date } })
                    }
                    onClear={() => handleChange({ target: { name: input.name, value: null } })}
                    value={fieldValue ? new Date(fieldValue) : undefined}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );

          case 'string':
          case 'text':
          default:
            return (
              <Grid.Item key={input.name} {...grid} direction="column">
                <Field.Root name={input.name} error={fieldError} width="100%">
                  <Field.Label>
                    {label}
                    {input.required && <span style={{ color: 'red' }}>*</span>}
                  </Field.Label>
                  <TextInput
                    placeholder={placeholder}
                    onChange={handleChange}
                    value={fieldValue ?? ''}
                  />
                  <Field.Error />
                </Field.Root>
              </Grid.Item>
            );
        }
      })}
    </Grid.Root>
  );
};

FormLayout.propTypes = {
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      input: PropTypes.object,
      grid: PropTypes.object.isRequired,
    })
  ).isRequired,
  gap: PropTypes.number,
};

export default FormLayout;
