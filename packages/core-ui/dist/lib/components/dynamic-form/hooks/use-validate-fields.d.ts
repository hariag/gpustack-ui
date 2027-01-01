import { statusType } from '../config/types';
export default function useValidateFields(params: {
    requiredFields?: string[];
    setValidateStatusList: (statusList: {
        [key: string]: statusType;
    }[]) => void;
}): {
    listMapValidator: (_: any, valueList: any) => Promise<void>;
    toggleValidation: (enabled: boolean) => void;
};
