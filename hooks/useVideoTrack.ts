import { useMemo } from "react";
import { useConnection } from "./useConnection";
import { useAsync } from "./useAsync";
import { of } from "rxjs";

export const useVideoTrack = (props: { connection: ReturnType<typeof useConnection> }) => {
    const { connection } = props;
    const video$ = useMemo(() => {
        if (!connection)
            return of(undefined);
        return connection.videoTrack$
    }, [connection])
       const video = useAsync({
        observable: video$,
       })
    return video;
}