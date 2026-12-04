import { WifiNoSignalIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";

export default function CustomEmpty() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <HugeiconsIcon icon={WifiNoSignalIcon} color="currentColor" />
        </EmptyMedia>
        <EmptyTitle>No data</EmptyTitle>
        <EmptyContent>
          <EmptyDescription>No data found</EmptyDescription>
        </EmptyContent>
      </EmptyHeader>
    </Empty>
  );
}
