import { Pressable, Text, View } from "react-native";
import { ErrorMessageStyles } from "./ErrorMessage.style";

type ErrorMessageProps = {
  children: string;
  onRetry: () => void;
};

const ErrorMessage = ({ children, onRetry }: ErrorMessageProps) => {
  return (
    <View style={ErrorMessageStyles.container}>
      <Text style={ErrorMessageStyles.errorText}>{children}</Text>
      <Pressable onPress={onRetry} style={ErrorMessageStyles.retryButton}>
        <Text style={ErrorMessageStyles.retryText}>Retry</Text>
      </Pressable>
    </View>
  );
};

ErrorMessage.displayName = "ErrorMessage";

export { ErrorMessage };
