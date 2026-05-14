import React from 'react';
import { useNavigation } from '@react-navigation/native';

export const useAppNavigation = () => {
  const navigation = useNavigation();

  const navigateTo = (screen, params) => {
    navigation.navigate(screen, params);
  };

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const replaceTo = (screen, params) => {
    navigation.replace(screen, params);
  };

  const resetTo = (screen) => {
    navigation.reset({
      index: 0,
      routes: [{ name: screen }],
    });
  };

  return {
    navigateTo,
    goBack,
    replaceTo,
    resetTo,
    navigation,
  };
};

export const useForm = (initialValues) => {
  const [values, setValues] = React.useState(initialValues);
  const [errors, setErrors] = React.useState({});

  const handleChange = (field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = (validationRules) => {
    const newErrors = {};
    Object.keys(validationRules).forEach(field => {
      const value = values[field];
      const rules = validationRules[field];
      
      if (rules.required && !value) {
        newErrors[field] = 'Este campo es requerido';
      } else if (rules.minLength && value.length < rules.minLength) {
        newErrors[field] = `Mínimo ${rules.minLength} caracteres`;
      } else if (rules.pattern && !rules.pattern.test(value)) {
        newErrors[field] = rules.message || 'Formato inválido';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    handleChange,
    validate,
    reset,
  };
};

export const useSearch = (data, searchFields) => {
  const [query, setQuery] = React.useState('');

  const filteredData = React.useMemo(() => {
    if (!query) return data;
    
    const lowerQuery = query.toLowerCase();
    return data.filter(item => {
      return searchFields.some(field => {
        const value = field.split('.').reduce((obj, key) => obj?.[key], null);
        return value?.toString().toLowerCase().includes(lowerQuery);
      });
    });
  }, [query, data, searchFields]);

  return {
    query,
    setQuery,
    filteredData,
  };
};
