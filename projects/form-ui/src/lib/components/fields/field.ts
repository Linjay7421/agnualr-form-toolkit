import { ConditionGroup, SingleCondition } from '../../services/jump-engine';
import { ValidationRule } from '../../validators';

export interface IFieldBase {}

type FieldType = 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export abstract class AbstractField<TValue = any, TConfig = any> implements IFieldBase {
  public id: string;
  public type!: FieldType;
  public title!: string;
  public placeholder?: string;
  public description?: string;
  public value: TValue;
  public required: boolean;
  public config?: TConfig;
  public validators: ValidationRule[] = [];
  public visibleIf?: ConditionGroup | SingleCondition;

  // Initialize with default values.
  constructor(options: {
    id: string;
    title: string;
    placeholder?: string;
    description?: string;
    value: TValue;
    required: boolean;
    config?: TConfig;
  }) {
    this.id = options.id;
    this.title = options.title;
    this.placeholder = options.placeholder;
    this.description = options.description;
    this.value = options.value;
    this.required = options.required = false;
    this.config = options.config;
  }
}

type TextConfig = {
  maxLength: number;
  minLength: number;
};

export class TextField extends AbstractField<string, TextConfig> {
  public override type: FieldType = 'text';
  constructor(options: {
    id: string;
    title: string;
    placeholder?: string;
    description?: string;
    value: string;
    required: boolean;
    config?: TextConfig;
  }) {
    super(options);
  }
}

type Option<TValue = string> = {
  label: string;
  value: TValue;
};

type SelectConfig = {
  multiple: boolean;
  options: Option[];
};

type MultiSelectConfig = SelectConfig & {
  multiple: true;
};

export class SelectField extends AbstractField<string, SelectConfig> {
  public override type: FieldType = 'select';

  constructor(options: {
    id: string;
    title: string;
    placeholder?: string;
    description?: string;
    value: string;
    required: boolean;
    config?: SelectConfig;
  }) {
    super(options);
  }
}

export class CheckboxField extends AbstractField<string[], MultiSelectConfig> {
  public override type: FieldType = 'checkbox';

  constructor(options: {
    id: string;
    title: string;
    placeholder?: string;
    description?: string;
    value: string[];
    required: boolean;
  }) {
    super(options);
  }
}

// export type FieldUnion = TextField | SelectField | CheckboxField;
