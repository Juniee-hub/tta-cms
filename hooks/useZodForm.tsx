import { z } from 'zod';
import { FormField } from '@/components/common/form/FormField';
import { ReactNode } from 'react';

type FieldConfig = {
  label: string;
  type?: 'text' | 'textarea' | 'radio' | 'file' | 'date' | 'select' | 'hidden' | 'number';
  _type?: string;
  options?: { label: string; value: any }[];
  maxLength?: number;
  required?: boolean;
  files?: Array<{ fileName?: string; name?: string }>;
  onFileRemove?: (index: number) => void;
  'data-files'?: string;
  fileUpload?: boolean;
  placeholder?: string;
  fileInputRef?: React.RefObject<HTMLInputElement>;
  fileDisplayRef?: React.RefObject<HTMLInputElement>;
};

interface ZodBaseDef {
    typeName: string;
    checks?: { kind: string; value: any }[];
    description?: string;
    metadata?: {
        label?: string;
    };
}

interface ZodEffectsDef extends ZodBaseDef {
    schema: SchemaField;
    effect: any;
}

interface ZodPreprocessDef extends ZodBaseDef {
    schema: SchemaField;
    transform: any;
}

interface ZodOptionalDef extends ZodBaseDef {
    innerType: SchemaField;
}

interface ZodEnumDef extends ZodBaseDef {
    values: string[];
}

type SchemaField = z.ZodType & {
    _def: ZodEffectsDef | ZodOptionalDef | ZodEnumDef | ZodPreprocessDef;
};

export const useZodForm = (schema: z.ZodObject<any>) => {
    const getBaseType = (f: SchemaField): SchemaField => {
        const def = f._def;
        if ('schema' in def) {
            return def.schema as SchemaField;
        }
        if ('innerType' in def) {
            return def.innerType as SchemaField;
        }
        return f;
    };
       
       const analyzeSchema = (field: SchemaField): FieldConfig | null => {
        const baseField = getBaseType(field);
        
        const config: FieldConfig = {
          label: field._def.metadata?.label || field._def.description || '',
          required: field._def.typeName !== 'ZodOptional',
          _type: field._def.typeName
        };
       
        switch (baseField._def.typeName) {
          case 'ZodString':
            config.type = 'text';
            const maxLength = baseField._def.checks?.find(check => check.kind === 'max')?.value;
            if (maxLength) config.maxLength = maxLength;
            return config;
          
          case 'ZodNumber':
            config.type = 'number';
            return config;
       
          case 'ZodDate':
            config.type = 'date';
            return config;
       
          case 'ZodEnum':
            if ('values' in baseField._def) {
              config.type = 'radio';
              const values = baseField._def.values;
              if (values.includes('Y') && values.includes('N')) {
                config.options = [
                  { label: '표시함', value: 'Y' },
                  { label: '표시안함', value: 'N' }
                ];
              }
            }
            return config;
       
          case 'ZodArray':
            config.type = 'file';
            // preprocess로 감싸진 array인 경우 추가 설정
            if (field._def.typeName === 'ZodEffects' || field._def.typeName === 'ZodPreprocess') {
                config.fileUpload = true; // 파일 업로드 필드임을 표시
            }
            return config;
       
          default:
            return null;
        }
       };
  const generateFormField = (
    name: string,
    config: FieldConfig | undefined,
    value: any | undefined,
    onChange: (value: any) => void,
    error?: string,
    additionalProps?: Record<string, any>
  ): ReactNode => {
    if (!config) {
      console.warn(`No field config found for field: ${name}`);
      return null;
    }

    const commonProps = {
      name,
      label: config.label,
      value,
      onChange,
      error,
      maxLength: config.maxLength,
      required: config.required,
      placeholder: config.placeholder,
      ...(config.type === 'file' ? {
        accept: '.pdf,.doc,.docx,.xls,.xlsx',
        files: config.files,
        onFileRemove: config.onFileRemove,
        'data-files': config['data-files'],
        fileInputRef: config.fileInputRef,
        fileDisplayRef: config.fileDisplayRef
      } : {}),
      ...additionalProps
    };

    switch (config?.type) {
      case 'text':
        return <FormField.Input {...commonProps} />;
      case 'textarea':
        return <FormField.TextArea {...commonProps} />;
      case 'date':
        return <FormField.Input {...commonProps} type="date" />;
      case 'radio':
        return (
          <FormField.Radio
            {...commonProps}
            options={config.options || []}
          />
        );
      case 'file':
        return <FormField.File {...commonProps} />;
      case 'select':
        return <FormField.Select {...commonProps} options={config.options || []} />;
      case 'hidden':
        // return <FormField.Hidden {...commonProps} />;
        // return <FormField.Input {...commonProps} />;
        return null;
      default:
        return null;
    }
  };

  const getFieldConfigs = ({additionalProps}: {additionalProps?: Record<string, any>} = {}) => {
    const configs: Record<string, FieldConfig & Record<string, any>> = {};
    if (schema.shape) {
      for (const [key, field] of Object.entries(schema.shape)) {
        const config = analyzeSchema(field as SchemaField);
        if (config) {
          configs[key] = config;
        }
      }
    }
    if(additionalProps) {
      for (const [key, value] of Object.entries(additionalProps)) {
        configs[key] = {
          ...(configs[key] || {}),
          ...value
        };
      }
    }
    return configs;
  };

  return {
    getFieldConfigs,
    generateFormField
  };
}; 