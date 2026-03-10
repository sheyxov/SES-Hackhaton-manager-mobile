import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { getHackathons } from "@/services/data.service";
import { mongoService } from "@/services/mongodb.service";
import { useRole } from "@/hooks/useRole";
import { canManageHackathons, canManageUsers, canCreateHackathon } from "@/utils/rbac";
import type { Hackathon } from "@/types/models";

export default function HomeScreen() {
  const router = useRouter();
  const { roleSlug } = useRole();
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const showAdmin = canManageHackathons(roleSlug) || canManageUsers(roleSlug) || canCreateHackathon(roleSlug);

  async function load() {
    try {
      const mongoResult = await mongoService.getHackathons();
      if (mongoResult.success && mongoResult.data?.length > 0) {
        setHackathons(mongoResult.data as any);
      } else {
        const h = await getHackathons();
        setHackathons(h);
      }
      setLoading(false);
      setRefreshing(false);
    } catch (err) {
      setLoading(false);
      setRefreshing(false);
      throw err;
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  const roleHint =
    roleSlug === "startup"
      ? "Hackathonlara qatılın, komanda qurun, startap yaradın"
      : roleSlug === "investor"
        ? "Hub-da startapları qiymətləndirin"
        : roleSlug === "it_company"
          ? "Hub-da startaplar və tərəfdaşlıq imkanları"
          : roleSlug === "organizer"
            ? "Hackathon yaradın – İdarəetmə panelindən"
            : null;

  return (
    <View className="flex-1 bg-slate-50">
      <View className="px-4 pt-2 pb-4">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-lg font-semibold text-slate-900">
              Programs & Hackathons
            </Text>
            <Text className="text-sm text-slate-600">
              Hackathonları seçin
            </Text>
          </View>
          <View className="flex-row gap-2">
            {showAdmin && (
              <TouchableOpacity
                onPress={() => router.push("/admin")}
                className="rounded-xl bg-slate-700 px-4 py-2"
              >
                <Text className="font-medium text-white">İdarəetmə</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        {roleHint ? (
          <View className="mt-2 rounded-xl bg-primary/10 border border-primary/30 px-3 py-2">
            <Text className="text-sm text-slate-700">{roleHint}</Text>
          </View>
        ) : null}
      </View>

      <FlatList
        data={hackathons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingTop: 0 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/hackathon/${item.id}`)}
            className="mb-3 rounded-xl border border-slate-200 bg-white p-4"
            activeOpacity={0.8}
          >
            <View className="flex-row items-start">
              {item.icon_url ? (
                <Text className="mr-3 text-2xl">{item.icon_url}</Text>
              ) : null}
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-900">
                  Hackathon
                </Text>
                {item.location ? (
                  <Text className="mt-1 text-sm text-slate-500">
                    📍 {item.location}
                  </Text>
                ) : null}
                <Text className="mt-1 text-xs text-slate-500">
                  {new Date(item.start_date).toLocaleDateString()} –{" "}
                  {new Date(item.end_date).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text className="py-8 text-center text-slate-500">
            Hackathon yoxdur.
          </Text>
        }
      />
    </View>
  );
}
