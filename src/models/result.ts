export interface Result<VType> {
  isSuccess: boolean;
  error: string;
  value: VType;
}
