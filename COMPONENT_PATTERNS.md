/**
 * Component and Hook Patterns Guide
 * Copy-paste templates for creating new components following the strict modular architecture
 */

# 📘 Component & Hook Patterns Guide

This guide provides copy-paste templates for creating new components and hooks that follow the strict modular architecture.

---

## 🎯 Quick Decision Tree

```
Are you creating...?

1. FORM with state/validation/submission?
   → Create hook (useMyForm) + component (MyForm) + use in page

2. DATA DISPLAY (read-only list, profile card)?
   → Create component (MyList) + use with data from hook in page

3. ASYNC OPERATION (fetch, filter, pagination)?
   → Create hook (useMyData) + component (MyDataDisplay) + use in page

4. UTILITY FUNCTION (validation, formatting)?
   → Create in lib/utils/ + import where needed

5. DATABASE OPERATION (CRUD)?
   → Create in lib/db/ + call from hooks/api routes only
```

---

## 📝 Template 1: Form Hook + Component

### Use Case: Contact form, settings form, search form

### Step 1: Create Hook

**File:** `hooks/useMyForm.ts`

```typescript
import { useState } from "react";
import { MyFormError, submitMyForm } from "@/lib/api/myform";

// Define state shape
interface MyFormState {
  fieldOne: string;
  fieldTwo: string;
  fieldThree: boolean;
  error: string | null;
  success: boolean;
  loading: boolean;
}

// Define return shape
export interface UseMyFormReturn {
  state: MyFormState;
  setFieldOne: (value: string) => void;
  setFieldTwo: (value: string) => void;
  setFieldThree: (value: boolean) => void;
  submit: () => Promise<void>;
  clearError: () => void;
  clearSuccess: () => void;
  reset: () => void;
}

// Create hook
export function useMyForm(): UseMyFormReturn {
  const [state, setState] = useState<MyFormState>({
    fieldOne: "",
    fieldTwo: "",
    fieldThree: false,
    error: null,
    success: false,
    loading: false,
  });

  // Setters for each field
  const setFieldOne = (value: string) => {
    setState((prev) => ({ ...prev, fieldOne: value, error: null }));
  };

  const setFieldTwo = (value: string) => {
    setState((prev) => ({ ...prev, fieldTwo: value, error: null }));
  };

  const setFieldThree = (value: boolean) => {
    setState((prev) => ({ ...prev, fieldThree: value, error: null }));
  };

  // Validation function
  const validate = (): string | null => {
    if (!state.fieldOne.trim()) {
      return "Field One is required";
    }
    if (state.fieldTwo.length < 5) {
      return "Field Two must be at least 5 characters";
    }
    return null;
  };

  // Submit function
  const submit = async () => {
    const error = validate();
    if (error) {
      setState((prev) => ({ ...prev, error }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      await submitMyForm({
        fieldOne: state.fieldOne,
        fieldTwo: state.fieldTwo,
        fieldThree: state.fieldThree,
      });

      setState((prev) => ({
        ...prev,
        loading: false,
        success: true,
      }));
    } catch (err) {
      const message =
        err instanceof MyFormError ? err.message : "An error occurred";
      setState((prev) => ({
        ...prev,
        loading: false,
        error: message,
      }));
    }
  };

  // Clear error
  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  // Clear success
  const clearSuccess = () => {
    setState((prev) => ({ ...prev, success: false }));
  };

  // Reset form
  const reset = () => {
    setState({
      fieldOne: "",
      fieldTwo: "",
      fieldThree: false,
      error: null,
      success: false,
      loading: false,
    });
  };

  return {
    state,
    setFieldOne,
    setFieldTwo,
    setFieldThree,
    submit,
    clearError,
    clearSuccess,
    reset,
  };
}
```

### Step 2: Create Component

**File:** `components/MyForm.tsx`

```typescript
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface MyFormProps {
  // State values
  fieldOne: string;
  fieldTwo: string;
  fieldThree: boolean;
  error: string | null;
  success: boolean;
  loading: boolean;

  // Callbacks
  onFieldOneChange: (value: string) => void;
  onFieldTwoChange: (value: string) => void;
  onFieldThreeChange: (value: boolean) => void;
  onSubmit: () => Promise<void>;
  onErrorDismiss: () => void;
  onSuccessDismiss: () => void;
}

export function MyForm(props: MyFormProps) {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await props.onSubmit();
  };

  return (
    <div className="max-w-md">
      {/* Success Message */}
      {props.success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
          <p>Form submitted successfully!</p>
          <button
            onClick={props.onSuccessDismiss}
            className="text-green-700 text-sm mt-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Error Message */}
      {props.error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          <p>{props.error}</p>
          <button
            onClick={props.onErrorDismiss}
            className="text-red-700 text-sm mt-2"
          >
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Field One */}
        <Input
          label="Field One"
          type="text"
          value={props.fieldOne}
          onChange={(e) => props.onFieldOneChange(e.target.value)}
          placeholder="Enter field one"
          disabled={props.loading}
          helperText="This field is required"
        />

        {/* Field Two */}
        <Input
          label="Field Two"
          type="text"
          value={props.fieldTwo}
          onChange={(e) => props.onFieldTwoChange(e.target.value)}
          placeholder="Enter field two (min 5 chars)"
          disabled={props.loading}
          className="mt-4"
          helperText="Minimum 5 characters"
        />

        {/* Checkbox Field */}
        <label className="flex items-center mt-4">
          <input
            type="checkbox"
            checked={props.fieldThree}
            onChange={(e) => props.onFieldThreeChange(e.target.checked)}
            disabled={props.loading}
            className="w-4 h-4"
          />
          <span className="ml-2 text-gray-700">I agree to the terms</span>
        </label>

        {/* Submit Button */}
        <div className="mt-6">
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={props.loading}
            className="w-full"
          >
            {props.loading ? "Submitting..." : "Submit"}
          </Button>
        </div>
      </form>
    </div>
  );
}
```

### Step 3: Use in Page

**File:** `app/myfeature/page.tsx`

```typescript
"use client";

import { useMyForm } from "@/hooks/useMyForm";
import { MyForm } from "@/components/MyForm";

export default function MyFeaturePage() {
  const form = useMyForm();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">My Feature</h1>

      <MyForm
        // State props
        fieldOne={form.state.fieldOne}
        fieldTwo={form.state.fieldTwo}
        fieldThree={form.state.fieldThree}
        error={form.state.error}
        success={form.state.success}
        loading={form.state.loading}
        // Callback props
        onFieldOneChange={form.setFieldOne}
        onFieldTwoChange={form.setFieldTwo}
        onFieldThreeChange={form.setFieldThree}
        onSubmit={form.submit}
        onErrorDismiss={form.clearError}
        onSuccessDismiss={form.clearSuccess}
      />
    </div>
  );
}
```

---

## 📊 Template 2: Data Display Component (Read-Only List)

### Use Case: Session list, message history, user list

### Step 1: Create Component (Simple - No Hook Needed)

**File:** `components/MyList.tsx`

```typescript
import React from "react";

export interface MyItem {
  id: string;
  title: string;
  description: string;
  timestamp: Date;
}

interface MyListProps {
  items: MyItem[];
  isLoading: boolean;
  selectedId: string | null;
  onSelectItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

export function MyList(props: MyListProps) {
  if (props.isLoading) {
    return <div className="text-center p-4">Loading...</div>;
  }

  if (props.items.length === 0) {
    return <div className="text-center p-4 text-gray-500">No items found</div>;
  }

  return (
    <ul className="space-y-2">
      {props.items.map((item) => (
        <li key={item.id} className="bg-white rounded-lg shadow p-4">
          <div
            onClick={() => props.onSelectItem(item.id)}
            className={`cursor-pointer p-2 rounded transition-colors ${
              props.selectedId === item.id
                ? "bg-blue-100"
                : "hover:bg-gray-100"
            }`}
          >
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
            <p className="text-xs text-gray-400 mt-2">
              {item.timestamp.toLocaleString()}
            </p>
          </div>

          <button
            onClick={() => props.onDeleteItem(item.id)}
            className="text-red-600 hover:text-red-800 text-sm mt-2"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
```

### Step 2: Use Hook for Data Fetching

**File:** `hooks/useMyList.ts`

```typescript
import { useState, useEffect } from "react";
import { MyItem, fetchMyItems, deleteMyItem } from "@/lib/api/mylist";

export interface UseMyListReturn {
  items: MyItem[];
  loading: boolean;
  error: string | null;
  selectedId: string | null;
  selectItem: (id: string) => void;
  deleteItem: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useMyList(): UseMyListReturn {
  const [items, setItems] = useState<MyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Fetch items on mount
  useEffect(() => {
    refresh();
  }, []);

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await fetchMyItems();
      setItems(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch items");
    } finally {
      setLoading(false);
    }
  };

  const selectItem = (id: string) => {
    setSelectedId(id);
  };

  const deleteItem = async (id: string) => {
    try {
      await deleteMyItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      setSelectedId(null);
    } catch (err) {
      setError("Failed to delete item");
    }
  };

  return {
    items,
    loading,
    error,
    selectedId,
    selectItem,
    deleteItem,
    refresh,
  };
}
```

### Step 3: Use in Page

**File:** `app/mylist/page.tsx`

```typescript
"use client";

import { useMyList } from "@/hooks/useMyList";
import { MyList } from "@/components/MyList";

export default function MyListPage() {
  const list = useMyList();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">My Items</h1>

      {list.error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {list.error}
        </div>
      )}

      <MyList
        items={list.items}
        isLoading={list.loading}
        selectedId={list.selectedId}
        onSelectItem={list.selectItem}
        onDeleteItem={list.deleteItem}
      />
    </div>
  );
}
```

---

## 🎨 Template 3: Modal/Dialog Component

### Use Case: Confirmation dialogs, detail modals, action modals

**File:** `components/ConfirmDialog.tsx`

```typescript
import React from "react";
import { Button } from "@/components/ui/Button";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  isDanger?: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export function ConfirmDialog(props: ConfirmDialogProps) {
  if (!props.isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm">
        <h2 className="text-xl font-bold mb-2">{props.title}</h2>
        <p className="text-gray-600 mb-4">{props.message}</p>

        <div className="flex gap-2 justify-end">
          <Button
            variant="ghost"
            onClick={props.onCancel}
            disabled={props.isLoading}
          >
            {props.cancelText || "Cancel"}
          </Button>

          <Button
            variant={props.isDanger ? "danger" : "primary"}
            onClick={props.onConfirm}
            disabled={props.isLoading}
          >
            {props.isLoading
              ? "Loading..."
              : props.confirmText || "Confirm"}
          </Button>
        </div>
      </div>
    </div>
  );
}
```

**Usage in Hook:**

```typescript
export interface UseConfirmDialogReturn {
  isOpen: boolean;
  data: ConfirmData | null;
  openConfirm: (data: ConfirmData) => void;
  closeConfirm: () => void;
  confirmAction: () => Promise<void>;
}

export function useConfirmDialog(): UseConfirmDialogReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<ConfirmData | null>(null);

  const openConfirm = (confirmData: ConfirmData) => {
    setData(confirmData);
    setIsOpen(true);
  };

  const closeConfirm = () => {
    setIsOpen(false);
    setData(null);
  };

  const confirmAction = async () => {
    if (data?.onConfirm) {
      await data.onConfirm();
    }
    closeConfirm();
  };

  return {
    isOpen,
    data,
    openConfirm,
    closeConfirm,
    confirmAction,
  };
}
```

---

## ✅ Template 4: Validation Hook (Reusable)

**File:** `hooks/useFormValidation.ts`

```typescript
import { useState, useCallback } from "react";

export interface ValidationRule {
  validate: (value: string) => boolean;
  message: string;
}

interface FieldError {
  [key: string]: string | null;
}

export interface UseFormValidationReturn {
  errors: FieldError;
  validateField: (fieldName: string, value: string) => boolean;
  validateAll: (formData: Record<string, string>) => boolean;
  setError: (fieldName: string, message: string | null) => void;
  clearErrors: () => void;
}

export function useFormValidation(
  rules: Record<string, ValidationRule[]>
): UseFormValidationReturn {
  const [errors, setErrors] = useState<FieldError>({});

  const validateField = useCallback(
    (fieldName: string, value: string): boolean => {
      const fieldRules = rules[fieldName];
      if (!fieldRules) return true;

      for (const rule of fieldRules) {
        if (!rule.validate(value)) {
          setErrors((prev) => ({ ...prev, [fieldName]: rule.message }));
          return false;
        }
      }

      setErrors((prev) => ({ ...prev, [fieldName]: null }));
      return true;
    },
    [rules]
  );

  const validateAll = useCallback(
    (formData: Record<string, string>): boolean => {
      let isValid = true;
      const newErrors: FieldError = {};

      for (const [fieldName, value] of Object.entries(formData)) {
        const fieldRules = rules[fieldName];
        if (!fieldRules) continue;

        for (const rule of fieldRules) {
          if (!rule.validate(value)) {
            newErrors[fieldName] = rule.message;
            isValid = false;
            break;
          }
        }
      }

      setErrors(newErrors);
      return isValid;
    },
    [rules]
  );

  const setError = (fieldName: string, message: string | null) => {
    setErrors((prev) => ({ ...prev, [fieldName]: message }));
  };

  const clearErrors = () => {
    setErrors({});
  };

  return {
    errors,
    validateField,
    validateAll,
    setError,
    clearErrors,
  };
}
```

**Usage:**

```typescript
const validation = useFormValidation({
  email: [
    {
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      message: "Invalid email format",
    },
  ],
  password: [
    {
      validate: (v) => v.length >= 8,
      message: "Password must be at least 8 characters",
    },
  ],
});

// Validate single field
validation.validateField("email", emailValue);

// Validate all
const isValid = validation.validateAll({
  email: emailValue,
  password: passwordValue,
});
```

---

## 📍 Template 5: Async Data Fetching Hook

**File:** `hooks/useAsync.ts`

```typescript
import { useState, useEffect, useCallback } from "react";

export interface UseAsyncReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate = true
): UseAsyncReturn<T> {
  const [state, setState] = useState<{
    data: T | null;
    loading: boolean;
    error: string | null;
  }>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : "An error occurred",
      });
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refetch: execute,
  };
}
```

**Usage:**

```typescript
const { data: posts, loading, error, refetch } = useAsync(
  async () => {
    const response = await fetch("/api/posts");
    return response.json();
  },
  true // Fetch immediately on mount
);
```

---

## 🚀 Best Practices Checklist

### For Hooks
- [ ] Exports `UseXReturn` interface
- [ ] Pure functions (no side effects outside of useEffect)
- [ ] Clear, simple API (few methods, well-named)
- [ ] Proper error handling
- [ ] Loading states managed
- [ ] Zero React component imports
- [ ] Testable in isolation

### For Components
- [ ] All state comes from props
- [ ] All actions are callbacks
- [ ] No Firebase imports
- [ ] No business logic
- [ ] Props fully typed with interface
- [ ] Renders based on props only
- [ ] Local UI state acceptable (dropdown, modal, etc.)
- [ ] Testable with fixture props

### For Pages
- [ ] Uses hooks for state/logic
- [ ] Composes components with hook state
- [ ] Single source of truth per feature
- [ ] Navigation-related logic acceptable
- [ ] No direct Firebase calls in component

---

## 🔗 Related Files

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Full architecture guide
- [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) - Refactoring details
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - File organization

---

**Version:** 1.0  
**Date:** February 25, 2026
