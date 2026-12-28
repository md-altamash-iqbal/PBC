package com.perfectbuilding.backend.repository;

import com.perfectbuilding.backend.entity.AiConversationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AiConversationLogRepository extends JpaRepository<AiConversationLog, Long> {
    List<AiConversationLog> findTop20ByOrderByCreatedAtDesc();
}
