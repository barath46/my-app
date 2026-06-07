import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button, ButtonText } from '@/components/ui/button';
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useAuth } from '@/contexts/AuthContext';

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email({ message: 'Enter a valid email.' })),
  password: z.string().trim().min(1, { message: 'Password is required.' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

enum LoginFormFieldName {
  Email = 'email',
  Password = 'password',
}

export default function Login() {
  const { isLoggingIn, signIn } = useAuth();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async ({ email, password }: LoginFormValues) => {
    const isSuccess = await signIn(email, password);
    if (isSuccess) {
      router.replace('/');
    }
  };

  return (
    <VStack className="flex-1 justify-center gap-6 p-6">
      <Text size="2xl" bold>
        Login
      </Text>

      <VStack className="gap-4">
        <Controller
          control={control}
          name={LoginFormFieldName.Email}
          render={({ field: { onBlur, onChange, value } }) => {
            const emailErrorMessage = errors.email?.message;
            const hasError = Boolean(emailErrorMessage);

            let errorContent: ReactNode = null;
            if (emailErrorMessage) {
              errorContent = (
                <FormControlError>
                  <FormControlErrorText>
                    {emailErrorMessage}
                  </FormControlErrorText>
                </FormControlError>
              );
            }

            return (
              <FormControl isInvalid={hasError}>
                <FormControlLabel>
                  <FormControlLabelText>Email</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    placeholder="name@email.com"
                    returnKeyType="next"
                  />
                </Input>
                {errorContent}
              </FormControl>
            );
          }}
        />

        <Controller
          control={control}
          name={LoginFormFieldName.Password}
          render={({ field: { onBlur, onChange, value } }) => {
            const passwordErrorMessage = errors.password?.message;
            const hasError = Boolean(passwordErrorMessage);

            let errorContent: ReactNode = null;
            if (passwordErrorMessage) {
              errorContent = (
                <FormControlError>
                  <FormControlErrorText>
                    {passwordErrorMessage}
                  </FormControlErrorText>
                </FormControlError>
              );
            }

            return (
              <FormControl isInvalid={hasError}>
                <FormControlLabel>
                  <FormControlLabelText>Password</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!isPasswordVisible}
                    placeholder="Enter your password"
                    returnKeyType="done"
                    onSubmitEditing={handleSubmit(onSubmit)}
                  />
                </Input>
                {errorContent}
              </FormControl>
            );
          }}
        />
      </VStack>

      <Button
        onPress={() => setIsPasswordVisible((v) => !v)}
        variant="link"
        size="sm"
        className="self-start"
      >
        <ButtonText>
          {isPasswordVisible ? 'Hide password' : 'Show password'}
        </ButtonText>
      </Button>

      <Button
        onPress={handleSubmit(onSubmit)}
        isDisabled={isLoggingIn || !isValid}
        size="lg"
      >
        <ButtonText>Login</ButtonText>
      </Button>
    </VStack>
  );
}
