import type { AlertProps } from "../types";

export const Alert = (props: AlertProps) => {
  var { type, message } = props;

  if (!message || message.trim() === "") {
    return null;
  }

  switch (type) {
    case "info":
      return (
        <>
          <h3 className="infoAlert">Info alert</h3>
        </>
      );
    case "success":
      return (
        <>
          <h3 className="successAlert">Success alert</h3>
        </>
      );
    case "warning":
      return (
        <>
          <h3 className="warningAlert">Warning alert</h3>
        </>
      );
  }
};
