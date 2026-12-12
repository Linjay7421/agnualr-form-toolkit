# form-ui Components

This table lists the public UI exports from `lib/components`.

| Category   | Name            | Selector               | Export Path                                            |
| ---------- | --------------- | ---------------------- | ------------------------------------------------------ |
| Fields     | BaseField       | `lib-base-field`       | `./components/fields/base-field/base-field`            |
| Fields     | PropertyField   | `lib-property-field`   | `./components/fields/property-field/property-field`    |
| Inputs     | FillBlank       | `lib-fill-blank`       | `./components/inputs/fill-blank/fill-blank`            |
| Radios     | BaseRadio       | `lib-base-radio`       | `./components/radios/base-radio/base-radio`            |
| Radios     | InputRadio      | `lib-input-radio`      | `./components/radios/input-radio/input-radio`          |
| Radios     | RadioGroup      | `lib-radio-group`      | `./components/radios/radio-group/radio-group`          |
| Checkboxes | BaseCheckbox    | `lib-base-checkbox`    | `./components/checkboxs/base-checkbox/base-checkbox`   |
| Checkboxes | CheckboxGroup   | `lib-checkbox-group`   | `./components/checkboxs/checkbox-group/checkbox-group` |
| Dropdown   | Dropdown        | `lib-dropdown`         | `./components/dropdown/dropdown`                       |
| Dropdown   | DropdownItem    | `[libDropdownItem]`    | `./components/dropdown/dropdown-item`                  |
| Dropdown   | DropdownTrigger | `[libDropdownTrigger]` | `./components/dropdown/dropdown-trigger`               |
| Dropdown   | DropdownMenu    | `[libDropdownMenu]`    | `./components/dropdown/dropdown-menu`                  |
| Ranges     | Slider          | `lib-slider`           | `./components/ranges/slider/slider`                    |
| Rating     | Rating          | `lib-rating`           | `./components/rating/rating`                           |
| General UI | Card            | `lib-card`             | `./components/card/card`                               |
| General UI | ButtonComponent | `[lib-button]`         | `./components/button/button`                           |
| General UI | Feedback        | `lib-feedback`         | `./components/feedback/feedback`                       |
| General UI | Collapse        | `lib-collapse`         | `./components/collapse/collapse`                       |

## Non-UI Export

`./components/fields/field` is also publicly exported, but it contains field model types and classes rather than an Angular component.


## form input conmponents

| Category   | Name          | Selector             | :Value_Access: | :Touched: | :Disable: |
| ---------- | ------------- | -------------------- | -------------- | --------- | --------- |
| Inputs     | FillBlank     | `lib-fill-blank`     |                |           |           |
| Radios     | BaseRadio     | `lib-base-radio`     |                |           |           |
| Radios     | InputRadio    | `lib-input-radio`    |                |           |           |
| Radios     | RadioGroup    | `lib-radio-group`    |                |           |           |
| Checkboxes | BaseCheckbox  | `lib-base-checkbox`  |                |           |           |
| Checkboxes | CheckboxGroup | `lib-checkbox-group` |                |           |           |
| Ranges     | Slider        | `lib-slider`         |                |           |           |
| Rating     | Rating        | `lib-rating`         |                |           |           |