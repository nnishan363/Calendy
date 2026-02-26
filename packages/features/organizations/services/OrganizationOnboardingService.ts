import logger from "@calcom/lib/logger";
import { prisma } from "@calcom/prisma";

type OnboardingId = string;

export class OrganizationOnboardingService {
    static async markAsComplete(id: OnboardingId) {
        logger.debug("Marking organization onboarding as complete", { id });
        return await prisma.organizationOnboarding.update({
            where: {
                id,
            },
            data: {
                error: null,
                isComplete: true,
            },
        });
    }
}
