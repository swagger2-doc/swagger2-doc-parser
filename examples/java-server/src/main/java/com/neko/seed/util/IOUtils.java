package com.neko.seed.util;

import java.io.Closeable;
import java.io.IOException;

/**
 *IO相关工具类
 * @author monik
 */
public class IOUtils {

    public static void closeQuietly(final Closeable closeable){
        try {
            if (closeable != null){
                closeable.close();
            }
        } catch (final IOException e){
            // ignore
        }
    }
}
